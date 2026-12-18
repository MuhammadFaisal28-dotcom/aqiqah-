"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CoverSection from "./CoverSection";
import MainInvitationSection from "./MainInvitationSection";
import CountdownSection from "./CountdownSection";
import LocationSection from "./LocationSection";
import ShareAndCalendarSection from "./ShareAndCalendarSection";
import WishesSection from "./WishesSection";
import ClosingSection from "./ClosingSection";
import MusicControl from "./MusicControl";
import FloatingNav from "./FloatingNav";

export default function InvitationExperience({ config, initialGuestName }) {
  const [isOpened, setIsOpened] = useState(false);
  const [guestName, setGuestName] = useState(initialGuestName || "Bapak/Ibu");
  const [currentUrl, setCurrentUrl] = useState(config.websiteUrl || "");
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSection, setActiveSection] = useState("undangan");
  const [toast, setToast] = useState("");

  const audioRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((text) => {
    setToast(text);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToast("");
    }, 4000);
  }, []);

  // Sinkronkan URL & parameter tamu ?to=... di sisi klien
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const toParam = (params.get("to") || "").trim();
    if (toParam) {
      setGuestName(toParam.slice(0, 80));
    }
    if (!config.websiteUrl) {
      setCurrentUrl(window.location.href);
    }
  }, [config.websiteUrl]);

  // Kunci scroll halaman selama sampul belum dibuka
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!isOpened) {
      document.body.classList.add("cover-locked");
    } else {
      document.body.classList.remove("cover-locked");
    }
    return () => {
      document.body.classList.remove("cover-locked");
    };
  }, [isOpened]);

  // Animasi fade-in dan pelacakan bagian aktif setelah undangan dibuka
  useEffect(() => {
    if (!isOpened || typeof window === "undefined") return;

    const sections = Array.from(document.querySelectorAll(".reveal-section"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id) {
              setActiveSection(entry.target.id);
            }
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    sections.forEach((el) => observer.observe(el));

    // Pastikan bagian pertama langsung terlihat halus
    const firstSection = document.getElementById("undangan");
    if (firstSection) {
      firstSection.classList.add("is-visible");
    }

    return () => observer.disconnect();
  }, [isOpened]);

  // Sinkronkan status audio jika pemutaran dijeda/berubah dari kontrol sistem
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume =
      typeof config.music.volume === "number" ? config.music.volume : 0.65;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onError = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, [config.music.volume]);

  const handleOpenInvitation = async () => {
    setIsOpened(true);

    const audio = audioRef.current;
    if (audio) {
      try {
        audio.volume =
          typeof config.music.volume === "number" ? config.music.volume : 0.65;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        showToast(
          "Undangan terbuka. Anda dapat memutar musik latar melalui tombol ikon musik di kanan bawah."
        );
      }
    }

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const handleToggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      showToast(
        "File musik belum dapat diputar. Pastikan file audio tersedia di folder public/audio."
      );
    }
  };

  return (
    <div className="damask-layer">
      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      <CoverSection
        config={config}
        guestName={guestName}
        isOpened={isOpened}
        onOpen={handleOpenInvitation}
      />

      <main
        className={`main-wrapper ${!isOpened ? "main-wrapper--hidden" : ""}`}
        aria-hidden={!isOpened}
      >
        <MainInvitationSection config={config} />
        <CountdownSection config={config} />
        <LocationSection config={config} onNotify={showToast} />
        <ShareAndCalendarSection
          config={config}
          currentUrl={currentUrl}
          onNotify={showToast}
        />
        <WishesSection
          childName={config.childName}
          onNotify={showToast}
        />
        <ClosingSection config={config} />
      </main>

      <MusicControl
        audioRef={audioRef}
        config={config}
        isPlaying={isPlaying}
        isOpened={isOpened}
        onToggle={handleToggleMusic}
      />

      {isOpened && <FloatingNav activeSection={activeSection} />}
    </div>
  );
}
