import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const LOCAL_DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_WISHES_FILE = path.join(LOCAL_DATA_DIR, "wishes.json");

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function getSupabaseCredentials() {
  const url = (process.env.SUPABASE_URL || "").trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    ""
  ).trim();

  if (!url || !key || !isValidHttpUrl(url)) return null;
  return { url, key };
}

function getSupabaseClient() {
  const creds = getSupabaseCredentials();
  if (!creds) return null;
  return createClient(creds.url, creds.key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function normalizeWishRecord(item) {
  if (!item || typeof item !== "object") return null;
  const name = typeof item.name === "string" ? item.name.trim() : "";
  const message = typeof item.message === "string" ? item.message.trim() : "";
  if (!name || !message) return null;
  return {
    id: item.id || crypto.randomUUID(),
    name,
    message,
    created_at:
      typeof item.created_at === "string" && Number.isFinite(Date.parse(item.created_at))
        ? item.created_at
        : new Date().toISOString(),
  };
}

async function readLocalWishes() {
  try {
    const raw = await fs.readFile(LOCAL_WISHES_FILE, "utf8");
    const cleaned = raw.replace(/^\uFEFF/, "").trim();
    if (!cleaned) return [];

    try {
      const parsed = JSON.parse(cleaned);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeWishRecord).filter(Boolean);
    } catch (parseErr) {
      console.error(
        "[wishesStore] File data/wishes.json rusak dan dipulihkan otomatis:",
        parseErr?.message
      );
      await writeLocalWishes([]).catch(() => {});
      return [];
    }
  } catch (err) {
    if (err && err.code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

async function writeLocalWishes(wishes) {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  const payload = `${JSON.stringify(wishes, null, 2)}\n`;
  const tempPath = `${LOCAL_WISHES_FILE}.${process.pid}.tmp`;

  try {
    await fs.writeFile(tempPath, payload, "utf8");
    await fs.rename(tempPath, LOCAL_WISHES_FILE);
  } catch (err) {
    await fs.rm(tempPath, { force: true }).catch(() => {});
    if (
      err &&
      (err.code === "EPERM" || err.code === "EBUSY" || err.code === "EXDEV")
    ) {
      await fs.writeFile(LOCAL_WISHES_FILE, payload, "utf8");
      return;
    }
    throw err;
  }
}

/**
 * Mengambil daftar ucapan dari Supabase (jika dikonfigurasi) atau penyimpanan file server lokal.
 * @returns {Promise<{ wishes: Array, storageMode: 'supabase' | 'local-file' }>}
 */
export async function listWishes() {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("wishes")
      .select("id, name, message, created_at")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      throw new Error(
        `Gagal memuat ucapan dari database Supabase: ${error.message}`
      );
    }

    const wishes = Array.isArray(data)
      ? data.map(normalizeWishRecord).filter(Boolean)
      : [];

    return {
      wishes,
      storageMode: "supabase",
    };
  }

  const localWishes = await readLocalWishes();
  const sorted = [...localWishes].sort(
    (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)
  );
  return {
    wishes: sorted.slice(0, 100),
    storageMode: "local-file",
  };
}

/**
 * Menyimpan ucapan baru secara persisten di server (Supabase atau file JSON lokal).
 * @param {{ name: string, message: string }} payload
 * @returns {Promise<{ wish: object, storageMode: 'supabase' | 'local-file' }>}
 */
export async function createWish({ name, message }) {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("wishes")
      .insert([{ name, message }])
      .select("id, name, message, created_at")
      .single();

    if (error) {
      throw new Error(
        `Gagal menyimpan ucapan ke database Supabase: ${error.message}`
      );
    }

    return {
      wish: normalizeWishRecord(data) || data,
      storageMode: "supabase",
    };
  }

  const newWish = {
    id: crypto.randomUUID(),
    name,
    message,
    created_at: new Date().toISOString(),
  };

  try {
    const current = await readLocalWishes();
    const updated = [newWish, ...current].slice(0, 500);
    await writeLocalWishes(updated);
    return {
      wish: newWish,
      storageMode: "local-file",
    };
  } catch (err) {
    if (err && (err.code === "EROFS" || err.code === "EACCES")) {
      throw new Error(
        "Penyimpanan lokal bersifat hanya-baca di server ini. Silakan isi SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY pada Environment Variables agar ucapan tersimpan permanen."
      );
    }
    throw err;
  }
}
