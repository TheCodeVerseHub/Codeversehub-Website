"use client";

import { useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "@/lib/theme";
import { soundEngine } from "@/lib/sound-engine";

export default function ThemeToggle() {
  const theme = useTheme();
  const switchOn = useRef<HTMLAudioElement>(null);
  const switchOff = useRef<HTMLAudioElement>(null);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === "dark" ? "light" : "dark";
    const rect = event.currentTarget.getBoundingClientRect();
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    void soundEngine.start();
    const sound = next === "light" ? switchOn.current : switchOff.current;
    if (sound) {
      sound.currentTime = 0;
      void sound.play().catch(() => {});
    }
    setTheme(next, origin);
  };

  return (
    <>
      {/* CC0 light switch recording by Breviceps: https://freesound.org/s/457037/ */}
      <audio ref={switchOn} src="/assets/audio/theme-switch-on.wav" preload="auto" />
      <audio ref={switchOff} src="/assets/audio/theme-switch-off.wav" preload="auto" />
      <button
        type="button"
        className="cvh-icon-btn cvh-theme-toggle"
        onClick={toggle}
        aria-label={theme === "dark" ? "Switch to day mode" : "Switch to night mode"}
        title={theme === "dark" ? "Day mode" : "Night mode"}
      >
        {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
    </>
  );
}
