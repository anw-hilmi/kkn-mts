const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getSiteData = async () => {
  const res = await fetch(`${BASE_URL}/site-data`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Gagal mengambil data website");
  return json.data;
};

export const saveSiteData = async (payload) => {
  const res = await fetch(`${BASE_URL}/site-data`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Gagal menyimpan perubahan");
  return json;
};

export const uploadMedia = async (file, folder = "general") => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const res = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Gagal mengupload gambar");
  return json.data.url;
};
