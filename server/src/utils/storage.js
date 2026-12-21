import path from "path";
import { supabase } from "../config/supabase.js";
import InvariantError from "../exceptions/invariantError.js";

const getBucket = () => process.env.SUPABASE_BUCKET || "mts-media";

export const uploadToSupabase = async (file, folder = "general") => {
  if (!file) throw new InvariantError("File tidak ditemukan");

  const bucket = getBucket();
  const ext = path.extname(file.originalname) || ".jpg";
  const filePath = `${folder}/${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    });

  if (error) throw new InvariantError(`Gagal upload file: ${error.message}`);

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
};

export const deleteFromSupabase = async (urls = []) => {
  const bucket = getBucket();
  const marker = `/storage/v1/object/public/${bucket}/`;

  const paths = [...new Set(urls)]
    .filter((url) => typeof url === "string" && url.includes(marker))
    .map((url) => decodeURIComponent(url.split(marker)[1].split("?")[0]));

  if (paths.length === 0) return;

  const { error } = await supabase.storage.from(bucket).remove(paths);
  if (error) {
    console.error("Gagal menghapus file lama di Supabase:", error.message);
  }
};
