"use client";

export function CalligraphyTitle({ title = "Tasyakuran Aqiqah" }) {
  const words = String(title).trim().split(/\s+/);
  const firstWord = words[0] || "Tasyakuran";
  const secondWord = words.slice(1).join(" ") || "Aqiqah";

  return (
    <div className="calligraphy-heading" aria-label={title}>
      <span className="calligraphy-line">
        <span className="calligraphy-initial">{firstWord.charAt(0)}</span>
        <span className="calligraphy-rest">{firstWord.slice(1)}</span>
      </span>
      <span className="calligraphy-line calligraphy-line--sub">
        <span className="calligraphy-initial">{secondWord.charAt(0)}</span>
        <span className="calligraphy-rest">{secondWord.slice(1)}</span>
      </span>
    </div>
  );
}

export function FramedBabyPhoto({
  photoSrc,
  frameSrc,
  alt,
  variant = "cover",
}) {
  return (
    <div
      className={`gold-frame-wrapper ${
        variant === "hero" ? "gold-frame-wrapper--hero" : ""
      }`}
    >
      <div className="gold-frame-aura" aria-hidden="true" />
      <div className="gold-frame-photo-slot">
        <img
          src={photoSrc}
          alt={alt}
          className="gold-frame-photo"
          loading="eager"
        />
      </div>
      <img
        src={frameSrc}
        alt=""
        aria-hidden="true"
        className="gold-frame-overlay"
      />
      <div className="gold-frame-sparkle" aria-hidden="true" />
    </div>
  );
}

export function NamePillBadge({ name }) {
  return (
    <div className="name-pill-badge">
      <span className="name-pill-text">{name}</span>
    </div>
  );
}

export function OrnateDivider() {
  return (
    <div
      aria-hidden="true"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.75rem",
        margin: "1rem auto",
        width: "min(240px, 75%)",
      }}
    >
      <span
        style={{
          flex: 1,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255, 224, 102, 0.85))",
        }}
      />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
          fill="#FFE066"
          fillOpacity="0.92"
        />
        <circle cx="12" cy="12" r="2.2" fill="#7A036A" />
      </svg>
      <span
        style={{
          flex: 1,
          height: "1px",
          background:
            "linear-gradient(90deg, rgba(255, 224, 102, 0.85), transparent)",
        }}
      />
    </div>
  );
}

export function CloudBank({ placement = "footer" }) {
  const isCover = placement === "cover";
  return (
    <div
      className={`cloud-bank ${isCover ? "cloud-bank--cover" : ""}`}
      aria-hidden="true"
    >
      <div className="cloud-wood-base" />
      {/* Lapisan awan pink-lavender di belakang */}
      <svg
        className="cloud-svg cloud-drift-alt"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="pinkCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5B8F6" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#E492EC" stopOpacity="0.92" />
          </linearGradient>
        </defs>
        <path
          fill="url(#pinkCloudGrad)"
          d="M0,155 C60,110 130,105 190,132 C230,78 320,76 375,118 C435,95 510,102 555,138 C615,88 710,82 775,126 C835,90 925,86 985,125 C1045,76 1150,74 1215,118 C1275,72 1375,80 1440,128 L1440,200 L0,200 Z"
        />
      </svg>

      {/* Lapisan awan putih lembut di depan */}
      <svg
        className="cloud-svg cloud-drift-slow"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="whiteCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.97" />
            <stop offset="70%" stopColor="#FDF0FE" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#F7D5FA" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          fill="url(#whiteCloudGrad)"
          d="M0,130 C55,95 125,95 178,124 C238,85 322,92 365,126 C428,96 508,104 560,134 C625,92 715,96 772,130 C835,94 928,98 982,132 C1048,88 1142,92 1205,128 C1270,88 1368,94 1440,125 L1440,180 L0,180 Z"
        />
      </svg>
    </div>
  );
}
