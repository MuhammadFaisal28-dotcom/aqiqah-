"use client";

import { useEffect, useState } from "react";
import { HeartHandshake, Loader2, Send } from "lucide-react";
import { OrnateDivider } from "./OrnateDecorations";

function formatWishDate(isoString) {
  const parsed = Date.parse(isoString);
  if (!Number.isFinite(parsed)) return "";
  try {
    return (
      new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Makassar",
      }).format(new Date(parsed)) + " WITA"
    );
  } catch {
    return "";
  }
}

async function parseApiJsonResponse(res) {
  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  const rawText = await res.text();
  const trimmed = rawText.trimStart();

  if (!contentType.includes("application/json") || trimmed.startsWith("<")) {
    console.error("[Buku Ucapan] Server mengembalikan respons non-JSON:", {
      status: res.status,
      contentType,
      preview: rawText.slice(0, 200),
    });

    if (res.status === 404) {
      throw new Error(
        "Layanan buku ucapan tidak ditemukan (404). Pastikan website dijalankan melalui server Next.js."
      );
    }
    if (res.status >= 500) {
      throw new Error(
        "Server sedang mengalami kendala saat memproses ucapan. Silakan coba beberapa saat lagi."
      );
    }
    throw new Error(
      "Server mengembalikan respons yang tidak valid. Silakan muat ulang halaman dan coba lagi."
    );
  }

  try {
    return JSON.parse(rawText);
  } catch (err) {
    console.error("[Buku Ucapan] Gagal mengurai JSON:", err, rawText.slice(0, 200));
    throw new Error("Format respons server tidak valid. Silakan coba lagi.");
  }
}

export default function WishesSection({
  childName = "Asyifa Nur Qanita",
  onNotify,
}) {
  const [wishes, setWishes] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let active = true;
    async function loadWishes() {
      try {
        const res = await fetch("/api/wishes", {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
        });
        const data = await parseApiJsonResponse(res);
        if (!res.ok) {
          throw new Error(data?.error || "Gagal memuat buku ucapan.");
        }
        if (active && Array.isArray(data.wishes)) {
          setWishes(data.wishes);
        }
      } catch (err) {
        if (active) {
          setErrorMsg(
            err?.message ||
              "Buku ucapan belum dapat dimuat saat ini. Silakan muat ulang halaman."
          );
        }
      } finally {
        if (active) setLoadingList(false);
      }
    }
    loadWishes();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorMsg("Mohon isi nama pengirim terlebih dahulu.");
      return;
    }
    if (trimmedName.length < 2) {
      setErrorMsg("Nama pengirim minimal 2 karakter.");
      return;
    }
    if (!trimmedMessage) {
      setErrorMsg("Mohon tuliskan ucapan atau doa terlebih dahulu.");
      return;
    }
    if (trimmedMessage.length < 3) {
      setErrorMsg("Ucapan atau doa minimal 3 karakter.");
      return;
    }

    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          Accept: "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({
          name: trimmedName,
          message: trimmedMessage,
        }),
      });
      const data = await parseApiJsonResponse(res);
      if (!res.ok) {
        throw new Error(data?.error || "Ucapan gagal dikirim.");
      }

      if (data?.wish) {
        setWishes((prev) => [data.wish, ...prev]);
      }
      setName("");
      setMessage("");
      if (onNotify) {
        onNotify("Jazakumullahu khairan! Ucapan dan doa Anda telah tersimpan.");
      }
    } catch (err) {
      setErrorMsg(
        err?.message || "Terjadi kendala saat mengirim ucapan. Silakan coba lagi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="ucapan" className="section-shell reveal-section">
      <div className="glass-card">
        <p className="section-eyebrow">Untaian Doa Restu</p>
        <h2 className="section-title">Buku Ucapan &amp; Doa</h2>
        <OrnateDivider />

        <p
          className="invitation-body-text"
          style={{ margin: "0 auto", textAlign: "center" }}
        >
          Kirimkan ucapan selamat serta doa terbaik untuk{" "}
          <strong>{childName}</strong> dan keluarga.
        </p>

        <form className="wishes-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="wish-name" className="field-label">
              Nama Pengirim
            </label>
            <input
              id="wish-name"
              name="name"
              type="text"
              maxLength={80}
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Contoh: Bapak Ahmad & Keluarga"
              className="field-input"
              disabled={submitting}
            />
          </div>

          <div className="field-group">
            <label htmlFor="wish-message" className="field-label">
              Ucapan &amp; Doa
            </label>
            <textarea
              id="wish-message"
              name="message"
              maxLength={600}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder={`Tuliskan ucapan tasyakuran dan doa terbaik untuk ${childName}...`}
              className="field-textarea"
              disabled={submitting}
            />
          </div>

          {errorMsg && (
            <p
              role="alert"
              style={{
                margin: 0,
                padding: "0.7rem 0.95rem",
                borderRadius: "12px",
                background: "rgba(180, 20, 60, 0.35)",
                border: "1px solid rgba(255, 168, 195, 0.55)",
                color: "#ffe4ee",
                fontSize: "0.88rem",
              }}
            >
              {errorMsg}
            </p>
          )}

          <div style={{ display: "flex", justifyContent: "center" }}>
            <button type="submit" className="btn-gold" disabled={submitting}>
              {submitting ? (
                <Loader2 size={18} className="spin" aria-hidden="true" />
              ) : (
                <Send size={17} aria-hidden="true" />
              )}
              <span>{submitting ? "MENGIRIM..." : "KIRIM UCAPAN"}</span>
            </button>
          </div>
        </form>

        <div
          style={{
            marginTop: "1.8rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255, 224, 102, 0.28)",
            paddingBottom: "0.6rem",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontWeight: 700,
              color: "var(--gold-bright)",
              fontSize: "0.95rem",
            }}
          >
            <HeartHandshake size={18} aria-hidden="true" />
            <span>Daftar Ucapan &amp; Doa</span>
          </span>
          <span
            style={{
              padding: "0.2rem 0.7rem",
              borderRadius: "9999px",
              background: "rgba(255, 224, 102, 0.16)",
              border: "1px solid rgba(255, 224, 102, 0.38)",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "var(--gold-bright)",
            }}
          >
            {wishes.length} Ucapan
          </span>
        </div>

        <div className="wishes-list" aria-live="polite">
          {loadingList ? (
            <p
              style={{
                textAlign: "center",
                color: "var(--pink-soft)",
                padding: "1.5rem 0",
              }}
            >
              Memuat ucapan dan doa...
            </p>
          ) : wishes.length === 0 ? (
            <p
              style={{
                textAlign: "center",
                color: "var(--pink-soft)",
                padding: "1.5rem 0",
                margin: 0,
              }}
            >
              Belum ada ucapan. Jadilah yang pertama mengirimkan doa terbaik
              untuk {childName}.
            </p>
          ) : (
            wishes.map((item) => {
              const initial = (item.name || "T").trim().charAt(0).toUpperCase();
              const formattedDate = formatWishDate(item.created_at);
              return (
                <article key={item.id} className="wish-card">
                  <div className="wish-avatar" aria-hidden="true">
                    {initial}
                  </div>
                  <div className="wish-body">
                    <div className="wish-meta">
                      <h3 className="wish-author">{item.name}</h3>
                      {formattedDate && (
                        <time className="wish-time" dateTime={item.created_at}>
                          {formattedDate}
                        </time>
                      )}
                    </div>
                    <p className="wish-message">{item.message}</p>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
