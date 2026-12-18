function toUtcCalendarStamp(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

function getEventDateRange(config) {
  const startMs = Date.parse(config.event.startIso);
  const durationHours = Number(config.event.calendarDurationHours) || 4;
  const startDate = new Date(startMs);
  const endDate = new Date(startMs + durationHours * 60 * 60 * 1000);
  return { startDate, endDate };
}

function escapeIcsText(value) {
  return String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Membuat tautan Google Calendar resmi dari konfigurasi undangan.
 * @param {object} config
 * @returns {string}
 */
export function buildGoogleCalendarUrl(config) {
  const { startDate, endDate } = getEventDateRange(config);
  const title = `${config.title} — ${config.childName}`;
  const locationText = config.location.venueName
    ? `${config.location.venueName}, ${config.location.address}`
    : config.location.address;

  const details = `${config.eventType} ${config.childName}.\n${config.texts.openingParagraph}\nWaktu: ${config.event.fullDateText}, Pukul ${config.event.timeDisplay}\nLokasi: ${locationText}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toUtcCalendarStamp(startDate)}/${toUtcCalendarStamp(endDate)}`,
    details,
    location: locationText,
    ctz: "Asia/Makassar",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Menghasilkan konten file kalender standar RFC 5545 (.ics).
 * @param {object} config
 * @returns {string}
 */
export function buildIcsContent(config) {
  const { startDate, endDate } = getEventDateRange(config);
  const nowStamp = toUtcCalendarStamp(new Date());
  const title = `${config.title} - ${config.childName}`;
  const locationText = config.location.venueName
    ? `${config.location.venueName}, ${config.location.address}`
    : config.location.address;
  const description = `${config.eventType} ${config.childName}. Waktu: ${config.event.fullDateText}, Pukul ${config.event.timeDisplay}. Tempat: ${locationText}.`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Undangan Digital Aqiqah//Asyifa Nur Qanita//ID",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:aqiqah-asyifa-nur-qanita-20261225@undangan`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${toUtcCalendarStamp(startDate)}`,
    `DTEND:${toUtcCalendarStamp(endDate)}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(locationText)}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n") + "\r\n";
}
