"use client";

import { MailOpen } from "lucide-react";
import {
  CalligraphyTitle,
  CloudBank,
  FramedBabyPhoto,
  NamePillBadge,
} from "./OrnateDecorations";

export default function CoverSection({
  config,
  guestName,
  isOpened,
  onOpen,
}) {
  return (
    <section
      className={`cover-overlay ${isOpened ? "is-opened" : ""}`}
      aria-label="Sampul Undangan Digital"
      aria-hidden={isOpened}
    >
      <div className="cover-inner">
        <CalligraphyTitle title={config.title} />

        <FramedBabyPhoto
          photoSrc={config.media.babyPhoto}
          frameSrc={config.media.goldFrameOverlay}
          alt={`Foto ${config.childName}`}
          variant="cover"
        />

        <NamePillBadge name={config.childName} />

        <div className="guest-card">
          <p className="guest-label">Kepada Yth.</p>
          <p className="guest-name">{guestName || "Bapak/Ibu"}</p>
        </div>

        <button
          type="button"
          className="btn-gold"
          onClick={onOpen}
          aria-label="Buka Undangan Tasyakuran Aqiqah"
        >
          <MailOpen size={18} aria-hidden="true" />
          <span>BUKA UNDANGAN</span>
        </button>
      </div>

      <CloudBank placement="cover" />
    </section>
  );
}
