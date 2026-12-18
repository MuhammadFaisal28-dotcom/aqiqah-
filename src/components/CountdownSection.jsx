"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { getCountdownState, pad2 } from "@/lib/countdown";
import { OrnateDivider } from "./OrnateDecorations";

export default function CountdownSection({ config }) {
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    const update = () => {
      setCountdown(
        getCountdownState(config.event.startIso, config.event.endIso, Date.now())
      );
    };

    update();
    const timerId = setInterval(update, 1000);
    return () => clearInterval(timerId);
  }, [config.event.startIso, config.event.endIso]);

  const status = countdown?.status || "upcoming";

  return (
    <section id="waktu" className="section-shell reveal-section">
      <div className="glass-card" style={{ textAlign: "center" }}>
        <p className="section-eyebrow">Menuju Hari Bahagia</p>
        <h2 className="section-title">Hitung Mundur Acara</h2>
        <OrnateDivider />

        <p
          style={{
            margin: "0 auto",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            color: "var(--pink-soft)",
            fontSize: "0.94rem",
          }}
        >
          <Clock size={16} aria-hidden="true" style={{ color: "var(--gold-bright)" }} />
          <span>
            {config.event.fullDateText} • Pukul {config.event.timeDisplay}
          </span>
        </p>

        {status === "upcoming" && (
          <div className="countdown-grid" role="timer" aria-live="off">
            <div className="countdown-box">
              <span className="countdown-number">
                {countdown ? pad2(countdown.days) : "--"}
              </span>
              <span className="countdown-unit">Hari</span>
            </div>
            <div className="countdown-box">
              <span className="countdown-number">
                {countdown ? pad2(countdown.hours) : "--"}
              </span>
              <span className="countdown-unit">Jam</span>
            </div>
            <div className="countdown-box">
              <span className="countdown-number">
                {countdown ? pad2(countdown.minutes) : "--"}
              </span>
              <span className="countdown-unit">Menit</span>
            </div>
            <div className="countdown-box">
              <span className="countdown-number">
                {countdown ? pad2(countdown.seconds) : "--"}
              </span>
              <span className="countdown-unit">Detik</span>
            </div>
          </div>
        )}

        {status === "ongoing" && (
          <div className="countdown-status-banner" role="status">
            Alhamdulillah, acara Tasyakuran dan Aqiqah{" "}
            <strong>{config.childName}</strong> sedang berlangsung hari ini. Kami
            menantikan kehadiran dan doa restu Bapak/Ibu.
          </div>
        )}

        {status === "finished" && (
          <div className="countdown-status-banner" role="status">
            Alhamdulillah, rangkaian acara Tasyakuran dan Aqiqah{" "}
            <strong>{config.childName}</strong> telah selesai dilaksanakan.
            Terima kasih atas seluruh doa restu dan perhatian Bapak/Ibu.
          </div>
        )}
      </div>
    </section>
  );
}
