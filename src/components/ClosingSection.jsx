"use client";

import { CloudBank, NamePillBadge, OrnateDivider } from "./OrnateDecorations";

function resolveFamilySignature(parents) {
  if (!parents) return "Keluarga Besar";
  const father = (parents.fatherName || "").trim();
  const mother = (parents.motherName || "").trim();
  if (father && mother) {
    return `${father} & ${mother}`;
  }
  if (father || mother) {
    return father || mother;
  }
  return parents.fallbackFamilyLabel || "Keluarga Besar";
}

export default function ClosingSection({ config }) {
  const familySignature = resolveFamilySignature(config.parents);

  return (
    <footer id="penutup" className="reveal-section">
      <div className="section-shell">
        <div className="glass-card" style={{ textAlign: "center" }}>
          <p className="section-eyebrow">Doa &amp; Terima Kasih</p>
          <h2 className="section-title">Penutup</h2>
          <OrnateDivider />

          <p className="invitation-body-text" style={{ margin: "0 auto 1rem" }}>
            {config.texts.closingThanks}
          </p>

          <p
            className="invitation-body-text"
            style={{
              margin: "0 auto 1.25rem",
              fontStyle: "italic",
              color: "#ffffff",
            }}
          >
            &ldquo;{config.texts.closingPrayer}&rdquo;
          </p>

          <p
            style={{
              margin: "0 auto 1.5rem",
              maxWidth: "52ch",
              fontSize: "1.04rem",
              fontWeight: 600,
              lineHeight: 1.65,
              color: "var(--gold-bright)",
            }}
          >
            {config.texts.closingHighlight}
          </p>

          <p
            style={{
              margin: "0 0 0.85rem",
              fontSize: "0.92rem",
              color: "var(--pink-soft)",
            }}
          >
            Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
          </p>

          <p
            style={{
              margin: "0 0 1.1rem",
              fontFamily: "var(--font-serif)",
              fontSize: "1.15rem",
              fontWeight: 600,
              color: "#ffffff",
            }}
          >
            {familySignature}
          </p>

          <NamePillBadge name={config.childName} />
        </div>
      </div>

      <CloudBank placement="footer" />
    </footer>
  );
}
