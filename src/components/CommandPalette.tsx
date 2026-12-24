"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, ExternalLink, Search } from "lucide-react";

interface SearchItem {
  id: string;
  title: string;
  description: string;
  href: string;
  group: string;
  tag?: string;
  external?: boolean;
}

const RESULT_LIMIT = 40;

/** Ctrl+K / Cmd+K command palette, like a desktop launcher for the site. */
export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const loadedRef = useRef(false);

  const loadItems = useCallback(async () => {
    if (loadedRef.current) return;
    loadedRef.current = true;
    setLoading(true);
    try {
      const res = await fetch("/api/search");
      if (res.ok) {
        const data = (await res.json()) as { items?: SearchItem[] };
        setItems(data.items ?? []);
      } else {
        loadedRef.current = false;
      }
    } catch {
      loadedRef.current = false;
    } finally {
      setLoading(false);
    }
  }, []);

  const openPalette = useCallback(() => {
    setOpen(true);
    setQuery("");
    setActive(0);
    void loadItems();
  }, [loadItems]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) close();
        else openPalette();
      }
    };
    const onOpen = () => openPalette();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("cvh:open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("cvh:open-search", onOpen);
    };
  }, [close, open, openPalette]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    document.body.style.overflow = "hidden";
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = "";
    };
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, RESULT_LIMIT);
    const terms = q.split(/\s+/).filter(Boolean);
    const scored: { item: SearchItem; score: number }[] = [];
    for (const item of items) {
      const haystack =
        `${item.title} ${item.description} ${item.group} ${item.tag ?? ""}`.toLowerCase();
      if (!terms.every((term) => haystack.includes(term))) continue;
      const title = item.title.toLowerCase();
      let score = 0;
      if (title === q) score += 100;
      else if (title.startsWith(q)) score += 60;
      else if (title.includes(q)) score += 30;
      if ((item.tag ?? "").toLowerCase().includes(q)) score += 10;
      if (item.group === "Site") score += 5;
      scored.push({ item, score });
    }
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, RESULT_LIMIT)
      .map((entry) => entry.item);
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    const el = document.getElementById(`cvh-palette-item-${active}`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const go = useCallback(
    (item: SearchItem) => {
      close();
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
    },
    [close, router],
  );

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => Math.min(results.length - 1, value + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(0, value - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = results[active];
      if (item) go(item);
    }
  };

  if (!open) return null;

  return (
    <div
      className="cvh-palette-backdrop"
      onMouseDown={close}
      role="presentation"
    >
      <div
        className="cvh-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Site search"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="cvh-palette-input-row">
          <Search className="w-4 h-4" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search projects, resources, docs and pages…"
            aria-label="Search the site"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="cvh-palette-kbd">esc</kbd>
        </div>

        <div className="cvh-palette-list" role="listbox" aria-label="Search results">
          {loading ? (
            <p className="cvh-palette-empty">Loading index…</p>
          ) : results.length === 0 ? (
            <p className="cvh-palette-empty">
              No results for “{query.trim()}”.
            </p>
          ) : (
            results.map((item, index) => (
              <Fragment key={item.id}>
                {index === 0 || results[index - 1].group !== item.group ? (
                  <p className="cvh-palette-group">{item.group}</p>
                ) : null}
                <button
                  type="button"
                  id={`cvh-palette-item-${index}`}
                  role="option"
                  aria-selected={index === active}
                  className={`cvh-palette-item${index === active ? " is-active" : ""}`}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => go(item)}
                >
                  <span className="cvh-palette-body">
                    <span className="cvh-palette-title-row">
                      <span className="cvh-palette-title">{item.title}</span>
                      {item.tag ? (
                        <span className="cvh-palette-tag">{item.tag}</span>
                      ) : null}
                    </span>
                    <span className="cvh-palette-desc">{item.description}</span>
                  </span>
                  {item.external ? (
                    <ExternalLink className="cvh-palette-icon" aria-hidden="true" />
                  ) : (
                    <CornerDownLeft className="cvh-palette-icon" aria-hidden="true" />
                  )}
                </button>
              </Fragment>
            ))
          )}
        </div>

        <div className="cvh-palette-foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
          <span className="cvh-palette-count">{results.length} results</span>
        </div>
      </div>
    </div>
  );
}
