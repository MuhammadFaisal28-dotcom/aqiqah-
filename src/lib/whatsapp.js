/**
 * Menyusun pesan undangan WhatsApp resmi berbahasa Indonesia beserta URL website otomatis.
 * @param {object} config
 * @param {string} [currentUrl]
 * @returns {string}
 */
export function buildWhatsAppShareMessage(config, currentUrl = "") {
  const resolvedUrl = (config.websiteUrl || currentUrl || "").trim();
  const locationLine = config.location.venueName
    ? `${config.location.venueName}, ${config.location.address}.`
    : `${config.location.address}.`;

  const parts = [
    "Assalamu'alaikum Warahmatullahi Wabarakatuh.",
    "",
    `Dengan penuh rasa syukur, kami mengundang Bapak/Ibu untuk hadir dalam acara Tasyakuran dan Aqiqah putri kami, ${config.childName}.`,
    "",
    config.event.fullDateText,
    `Pukul ${config.event.timeDisplay}`,
    locationLine,
    "",
    "Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu berkenan hadir.",
    "",
    "Wassalamu'alaikum Warahmatullahi Wabarakatuh.",
  ];

  if (resolvedUrl) {
    parts.push("", `Buka undangan digital:\n${resolvedUrl}`);
  }

  return parts.join("\n");
}

/**
 * Menghasilkan URL WhatsApp Share (`https://wa.me/?text=...`).
 * @param {object} config
 * @param {string} [currentUrl]
 * @returns {string}
 */
export function buildWhatsAppShareUrl(config, currentUrl = "") {
  const text = buildWhatsAppShareMessage(config, currentUrl);
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
