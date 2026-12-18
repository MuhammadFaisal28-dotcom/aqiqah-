/**
 * Menghitung status dan selisih waktu menuju acara berdasarkan ISO string berzona WITA (+08:00).
 * @param {string} startIso
 * @param {string} endIso
 * @param {number} [nowMs]
 * @returns {{ status: 'upcoming' | 'ongoing' | 'finished', days: number, hours: number, minutes: number, seconds: number, totalMs: number }}
 */
export function getCountdownState(startIso, endIso, nowMs = Date.now()) {
  const startMs = Date.parse(startIso);
  const endMs = endIso ? Date.parse(endIso) : startMs + 4 * 60 * 60 * 1000;

  if (!Number.isFinite(startMs)) {
    return {
      status: "upcoming",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
    };
  }

  if (nowMs >= endMs) {
    return {
      status: "finished",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
    };
  }

  if (nowMs >= startMs) {
    return {
      status: "ongoing",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
    };
  }

  const diffMs = Math.max(0, startMs - nowMs);
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    status: "upcoming",
    days,
    hours,
    minutes,
    seconds,
    totalMs: diffMs,
  };
}

/**
 * Format angka dua digit (misal 5 -> "05").
 * @param {number} value
 * @returns {string}
 */
export function pad2(value) {
  return String(Math.max(0, Math.floor(value))).padStart(2, "0");
}
