"use client";

import { useState } from "react";
import { CalendarPlus, Check, Copy, Download, Share2 } from "lucide-react";
import { buildGoogleCalendarUrl, buildIcsContent } from "@/lib/calendar";
import { buildWhatsAppShareUrl } from "@/lib/whatsapp";
import { OrnateDivider } from "./OrnateDecorations";

export default function ShareAndCalendarSection({ config, currentUrl, onNotify }) {
  const [showCalendarOptions, setShowCalendarOptions] = useState(false);
  const [copied, setCopied] = useState(false);

  const googleCalendarUrl = buildGoogleCalendarUrl(config);
  const whatsappUrl = buildWhatsAppShareUrl(config, currentUrl);

  const handleDownloadIcs = () => {
    const icsData = buildIcsContent(config);
    const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tasyakuran-aqiqah-asyifa-nur-qanita.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    if (onNotify) {
      onNotify("File kalender (.ics) berhasil diunduh.");
    }
  };

  const handleCopyLink = async () => {
    const targetUrl = (config.websiteUrl || currentUrl || "").trim();
    if (!targetUrl) return;
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      if (onNotify) {
        onNotify("Tautan undangan berhasil disalin ke papan klip.");
      }
      setTimeout(() => setCopied(false), 2500);
    } catch {
      if (onNotify) {
        onNotify("Tidak dapat menyalin otomatis. Silakan salin tautan dari bilah alamat browser.");
      }
    }
  };

  return (
    <section id="bagikan" className="section-shell reveal-section">
      <div className="glass-card" style={{ textAlign: "center" }}>
        <p className="section-eyebrow">Pengingat &amp; Berbagi Kabar Baik</p>
        <h2 className="section-title">Simpan &amp; Bagikan Undangan</h2>
        <OrnateDivider />

        <p className="invitation-body-text" style={{ margin: "0 auto" }}>
          Simpan jadwal acara agar tidak terlewat atau bagikan undangan ini
          kepada keluarga serta kerabat melalui WhatsApp.
        </p>

        <div className="action-row">
          <button
            type="button"
            className="btn-gold"
            onClick={() => setShowCalendarOptions((prev) => !prev)}
            aria-expanded={showCalendarOptions}
          >
            <CalendarPlus size={18} aria-hidden="true" />
            <span>SIMPAN KE KALENDER</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <Share2 size={18} aria-hidden="true" />
            <span>BAGIKAN VIA WHATSAPP</span>
          </a>

          <button
            type="button"
            className="btn-outline-pink"
            onClick={handleCopyLink}
          >
            {copied ? (
              <Check size={17} aria-hidden="true" />
            ) : (
              <Copy size={17} aria-hidden="true" />
            )}
            <span>{copied ? "TAUTAN TERSALIN" : "SALIN TAUTAN"}</span>
          </button>
        </div>

        {showCalendarOptions && (
          <div
            style={{
              marginTop: "1.25rem",
              padding: "1.15rem",
              borderRadius: "18px",
              background: "rgba(44, 2, 40, 0.7)",
              border: "1px solid rgba(255, 224, 102, 0.38)",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.75rem",
            }}
          >
            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-pink"
            >
              <CalendarPlus size={17} aria-hidden="true" />
              <span>Buka Google Calendar</span>
            </a>
            <button
              type="button"
              className="btn-outline-pink"
              onClick={handleDownloadIcs}
            >
              <Download size={17} aria-hidden="true" />
              <span>Unduh File Kalender (.ics)</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
