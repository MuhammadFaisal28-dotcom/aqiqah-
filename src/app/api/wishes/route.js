import { NextResponse } from "next/server";
import { createWish, listWishes } from "@/lib/wishesStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function jsonResponse(payload, status = 200) {
  return NextResponse.json(payload, {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

function sanitizeInput(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export async function GET() {
  try {
    const result = await listWishes();
    return jsonResponse({ ok: true, ...result }, 200);
  } catch (err) {
    console.error("[GET /api/wishes]", err);
    return jsonResponse(
      {
        ok: false,
        error:
          err?.message ||
          "Maaf, daftar ucapan belum dapat dimuat saat ini. Silakan coba lagi sebentar.",
      },
      500
    );
  }
}

export async function POST(request) {
  try {
    let body = null;
    try {
      body = await request.json();
    } catch {
      body = null;
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return jsonResponse(
        { ok: false, error: "Format data ucapan tidak valid." },
        400
      );
    }

    const name = sanitizeInput(body.name);
    const message = sanitizeInput(body.message);

    if (!name) {
      return jsonResponse(
        { ok: false, error: "Nama pengirim wajib diisi." },
        400
      );
    }

    if (name.length < 2 || name.length > 80) {
      return jsonResponse(
        {
          ok: false,
          error: "Nama pengirim harus terdiri dari 2 hingga 80 karakter.",
        },
        400
      );
    }

    if (!message) {
      return jsonResponse(
        { ok: false, error: "Ucapan atau doa wajib diisi." },
        400
      );
    }

    if (message.length < 3 || message.length > 600) {
      return jsonResponse(
        {
          ok: false,
          error: "Ucapan atau doa harus terdiri dari 3 hingga 600 karakter.",
        },
        400
      );
    }

    const result = await createWish({ name, message });
    return jsonResponse({ ok: true, ...result }, 201);
  } catch (err) {
    console.error("[POST /api/wishes]", err);
    return jsonResponse(
      {
        ok: false,
        error:
          err?.message ||
          "Maaf, ucapan belum dapat disimpan saat ini. Silakan coba beberapa saat lagi.",
      },
      500
    );
  }
}
