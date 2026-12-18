"use client";

import { MapPin, Navigation } from "lucide-react";
import { resolveLocationConfig } from "@/lib/maps";
import { OrnateDivider } from "./OrnateDecorations";

export default function LocationSection({ config, onNotify }) {
  const { location } = config;
  const resolved = resolveLocationConfig(location);

  const handleUnconfiguredClick = () => {
    if (onNotify) {
      onNotify(
        location.unconfiguredMessage ||
          "Lokasi peta sedang diperbarui. Silakan cek kembali beberapa saat lagi."
      );
    }
  };

  return (
    <section id="lokasi" className="section-shell reveal-section">
      <div className="glass-card" style={{ textAlign: "center" }}>
        <p className="section-eyebrow">Peta &amp; Petunjuk Arah</p>
        <h2 className="section-title">{location.sectionTitle || "Lokasi Acara"}</h2>
        <OrnateDivider />

        <p
          style={{
            margin: "0 auto 1.25rem",
            fontSize: "1.08rem",
            fontWeight: 600,
            color: "#ffffff",
            lineHeight: 1.6,
          }}
        >
          {location.venueName ? `${location.venueName} — ` : ""}
          {location.address}
        </p>

        {resolved.isConfigured ? (
          <>
            {resolved.embedUrl ? (
              <div
                style={{
                  borderRadius: "18px",
                  overflow: "hidden",
                  border: "1.5px solid rgba(255, 224, 102, 0.48)",
                  boxShadow: "0 12px 30px rgba(24, 1, 22, 0.5)",
                }}
              >
                <iframe
                  title={`Peta ${location.sectionTitle} - ${location.address}`}
                  src={resolved.embedUrl}
                  className="location-map-frame"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="location-notice-box">
                Tautan Google Maps sudah siap digunakan. Tekan tombol di bawah
                untuk membuka peta lokasi atau petunjuk arah secara langsung.
              </div>
            )}

            <div className="action-row">
              <a
                href={resolved.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <MapPin size={18} aria-hidden="true" />
                <span>LIHAT LOKASI</span>
              </a>
              <a
                href={resolved.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-pink"
              >
                <Navigation size={18} aria-hidden="true" />
                <span>PETUNJUK ARAH</span>
              </a>
            </div>
          </>
        ) : (
          <>
            <div className="location-notice-box" role="status">
              <p
                style={{
                  margin: "0 0 0.4rem",
                  fontWeight: 700,
                  color: "var(--gold-bright)",
                }}
              >
                Lokasi Peta Sedang Diperbarui
              </p>
              <p style={{ margin: 0 }}>{location.unconfiguredMessage}</p>
            </div>

            <div className="action-row">
              <button
                type="button"
                className="btn-gold"
                onClick={handleUnconfiguredClick}
              >
                <MapPin size={18} aria-hidden="true" />
                <span>LIHAT LOKASI</span>
              </button>
              <button
                type="button"
                className="btn-outline-pink"
                onClick={handleUnconfiguredClick}
              >
                <Navigation size={18} aria-hidden="true" />
                <span>PETUNJUK ARAH</span>
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
