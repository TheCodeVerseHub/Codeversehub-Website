"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { CheckCircle, Loader2, Send } from "lucide-react";

const FORMSPREE_FORM_ID =
  process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || "mdkvwgln";

const inputClasses =
  "w-full px-3.5 py-2.5 rounded-[4px] bg-[rgba(255,255,255,0.04)] border border-white/10 text-white text-sm placeholder-[#666666] focus:border-[#10b981]/55 focus:ring-1 focus:ring-[#10b981]/25 outline-none transition-all duration-150";

export default function TestimonialForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const form = new FormData(event.currentTarget);
    const review = String(form.get("review") || "").trim();
    if (review.length < 40) {
      event.preventDefault();
      setError("Please write at least 40 characters.");
      return;
    }
    setError(null);
    void handleSubmit(event);
  };

  if (state.succeeded) {
    return (
      <div className="card p-6 md:p-8 text-center max-w-2xl mx-auto">
        <CheckCircle className="w-10 h-10 text-green-400 mx-auto mb-3" />
        <h3 className="font-heading text-base font-semibold text-white mb-1.5">
          Thanks for sharing your review
        </h3>
        <p className="text-text-muted text-sm">
          A maintainer will review it before it appears on the site.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="card p-6 md:p-8 max-w-2xl mx-auto space-y-4 text-left"
    >
      <input
        type="hidden"
        name="_subject"
        value="New community testimonial from the website"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="testimonial-name"
            className="block text-text-secondary text-xs font-medium mb-1.5"
          >
            Discord username <span className="text-red-400">*</span>
          </label>
          <input
            id="testimonial-name"
            name="username"
            type="text"
            required
            placeholder="e.g. aditya"
            className={inputClasses}
          />
          <ValidationError
            prefix="Username"
            field="username"
            errors={state.errors}
            className="text-red-400 text-xs mt-1"
          />
        </div>
        <div>
          <label
            htmlFor="testimonial-platform"
            className="block text-text-secondary text-xs font-medium mb-1.5"
          >
            Where did you share it?
          </label>
          <select
            id="testimonial-platform"
            name="platform"
            defaultValue="Website"
            className={inputClasses}
          >
            <option value="Website">Website</option>
            <option value="Top.gg">Top.gg</option>
            <option value="DISBOARD">DISBOARD</option>
            <option value="Discord">Discord</option>
          </select>
        </div>
      </div>
      <div>
        <label
          htmlFor="testimonial-review"
          className="block text-text-secondary text-xs font-medium mb-1.5"
        >
          Your review <span className="text-red-400">*</span>
        </label>
        <textarea
          id="testimonial-review"
          name="review"
          rows={4}
          required
          minLength={40}
          placeholder="What did you build or learn with the community? (min. 40 characters)"
          className={`${inputClasses} resize-none`}
        />
        <ValidationError
          prefix="Review"
          field="review"
          errors={state.errors}
          className="text-red-400 text-xs mt-1"
        />
      </div>
      {error ? <p className="text-red-400 text-sm">{error}</p> : null}
      <button
        type="submit"
        disabled={state.submitting}
        className="btn-primary h-10 px-6 text-[0.8125rem] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {state.submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" /> Send review
          </>
        )}
      </button>
      <p className="text-[0.6875rem] text-text-muted leading-relaxed">
        Reviews are checked by a maintainer before they are published.
      </p>
    </form>
  );
}
