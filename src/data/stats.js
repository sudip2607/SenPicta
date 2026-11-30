import gallery from "./gallery.json";

const all = Object.values(gallery).flat();
const yearOf = (p) => Number((p.src.match(/(\d{4})-\d{2}-\d{2}/) || [])[1]) || null;

export const totalPhotos = all.length;
export const styleCount = Object.keys(gallery).length;
export const yearsShooting = Math.max(1, new Date().getFullYear() - Math.min(...all.map(yearOf).filter(Boolean)));
export const sinceYear = (style) => {
  const years = (gallery[style] || []).map(yearOf).filter(Boolean);
  return years.length ? Math.min(...years) : null;
};
