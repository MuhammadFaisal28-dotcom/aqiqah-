"use client";

import {
  CalligraphyTitle,
  FramedBabyPhoto,
  NamePillBadge,
  OrnateDivider,
} from "./OrnateDecorations";

function formatParentsLine(parents) {
  if (!parents) return null;
  const father = (parents.fatherName || "").trim();
  const mother = (parents.motherName || "").trim();

  if (father && mother) {
    return `Putri dari ${father} & ${mother}`;
  }
  if (father || mother) {
    return `Putri dari ${father || mother}`;
  }
  return null;
}

export default function MainInvitationSection({ config }) {
  const parentsLine = formatParentsLine(config.parents);

  return (
    <section id="undangan" className="section-shell reveal-section">
      <div className="glass-card">
        <div className="hero-grid">
          <div className="hero-photo-col">
            <FramedBabyPhoto
              photoSrc={config.media.babyPhoto}
              frameSrc={config.media.goldFrameOverlay}
              alt={`Foto ${config.childName}`}
              variant="hero"
            />
            <NamePillBadge name={config.childName} />
            {parentsLine && <p className="parents-info">{parentsLine}</p>}
          </div>

          <div className="hero-info-col">
            <CalligraphyTitle title={config.title} />

            <p className="arabic-bismillah" lang="ar" dir="rtl">
              {config.texts.bismillah}
            </p>

            <p className="invitation-body-text">
              {config.texts.openingParagraph}
            </p>

            <p
              style={{
                margin: "0.15rem 0",
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(1.5rem, 4vw, 2rem)",
                fontWeight: 700,
                color: "var(--gold-bright)",
                textShadow: "0 2px 10px rgba(34, 1, 30, 0.65)",
              }}
            >
              {config.childName}
            </p>

            <div className="schedule-banner" aria-label="Informasi Waktu dan Tempat">
              <div className="schedule-date-col">
                <span className="schedule-day">{config.event.dayName}</span>
                <span className="schedule-num">{config.event.dateNumber}</span>
                <span className="schedule-month">{config.event.monthYear}</span>
              </div>

              <div className="schedule-divider" aria-hidden="true" />

              <div className="schedule-detail-col">
                <div className="schedule-detail-row">
                  <span className="schedule-detail-label">Hari &amp; Tanggal</span>
                  <span className="schedule-detail-value">
                    {config.event.fullDateText}
                  </span>
                </div>
                <div className="schedule-detail-row">
                  <span className="schedule-detail-label">Waktu</span>
                  <span className="schedule-detail-value">
                    Pukul {config.event.timeDisplay}
                  </span>
                </div>
                <div className="schedule-detail-row">
                  <span className="schedule-detail-label">Tempat</span>
                  <span className="schedule-detail-value">
                    {config.location.venueName
                      ? `${config.location.venueName}, ${config.location.address}`
                      : config.location.address}
                  </span>
                </div>
              </div>
            </div>

            <OrnateDivider />

            <p className="invitation-body-text">
              &ldquo;{config.texts.invitationParagraph}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
