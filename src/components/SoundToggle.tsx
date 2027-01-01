"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { soundEngine } from "@/lib/sound-engine";

export default function SoundToggle({ variant = "icon" }: { variant?: "icon" | "inline" }) {
  const [enabled, setEnabled] = useState(() => soundEngine.isEnabled());

  useEffect(() => {
    return soundEngine.subscribe(setEnabled);
  }, []);

  const handleToggle = () => {
    void soundEngine.toggle();
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        data-sound-toggle
        onClick={handleToggle}
        className="cvh-sound-inline"
        aria-pressed={enabled}
        aria-label={enabled ? "Mute sound effects" : "Enable sound effects"}
      >
        {enabled ? (
          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
        ) : (
          <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
        )}
        <span>{enabled ? "Audio on" : "Audio off"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      data-sound-toggle
      className={`cvh-icon-btn${enabled ? " is-audio-active" : ""}`}
      onClick={handleToggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute sound effects" : "Enable sound effects"}
      title={enabled ? "Mute audio" : "Enable audio"}
    >
      {enabled ? (
        <Volume2 className="w-4 h-4" aria-hidden="true" />
      ) : (
        <VolumeX className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
