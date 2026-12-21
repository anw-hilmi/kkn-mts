const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const fetchSiteData = async () => {
  const res = await fetch(`${BASE_URL}/site-data`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Gagal mengambil data website");
  return json.data;
};
