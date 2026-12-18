"use client";

import { CalendarClock, Home, MapPin, MessageCircleHeart, Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { id: "undangan", label: "Undangan", Icon: Home },
  { id: "waktu", label: "Waktu", Icon: CalendarClock },
  { id: "lokasi", label: "Lokasi", Icon: MapPin },
  { id: "ucapan", label: "Ucapan", Icon: MessageCircleHeart },
  { id: "penutup", label: "Penutup", Icon: Sparkles },
];

export default function FloatingNav({ activeSection }) {
  return (
    <nav className="floating-nav" aria-label="Navigasi Bagian Undangan">
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeSection === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            className={`floating-nav-link ${isActive ? "is-active" : ""}`}
            aria-current={isActive ? "location" : undefined}
          >
            <Icon size={16} aria-hidden="true" />
            <span className="floating-nav-label">{label}</span>
          </a>
        );
      })}
    </nav>
  );
}
