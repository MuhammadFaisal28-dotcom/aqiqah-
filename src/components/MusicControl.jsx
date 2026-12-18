"use client";

import { Music, Pause, Volume2 } from "lucide-react";

export default function MusicControl({
  audioRef,
  config,
  isPlaying,
  isOpened,
  onToggle,
}) {
  return (
    <>
      <audio
        ref={audioRef}
        src={config.music.src}
        loop={config.music.loop !== false}
        preload="metadata"
      />

      {isOpened && (
        <div className="music-fab-wrap">
          <div className="music-track-pill" aria-hidden="true">
            {isPlaying
              ? `Memutar: ${config.music.title} — ${config.music.artist}`
              : `${config.music.title} (Dijeda)`}
          </div>

          <button
            type="button"
            onClick={onToggle}
            className={`music-fab ${isPlaying ? "is-playing" : ""}`}
            aria-label={
              isPlaying ? "Matikan musik latar" : "Putar musik latar"
            }
            title={
              isPlaying
                ? `Jeda: ${config.music.title}`
                : `Putar: ${config.music.title}`
            }
          >
            {isPlaying ? (
              <Pause size={20} aria-hidden="true" />
            ) : (
              <Volume2 size={20} aria-hidden="true" />
            )}
            <span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>
              <Music size={14} />
            </span>
          </button>
        </div>
      )}
    </>
  );
}
