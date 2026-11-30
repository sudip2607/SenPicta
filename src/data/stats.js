import gallery from "./gallery.json";

const all = Object.values(gallery).flat();
const yearOf = (p) => Number((p.src.match(/(\d{4})-\d{2}-\d{2}/) || [])[1]) || null;
const START_YEAR = 2011;
const getYearsShooting = () => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const jan2ThisYear = new Date(currentYear, 0, 2);

  if (now >= jan2ThisYear) {
    return Math.max(15, currentYear - START_YEAR);
  }

  return Math.max(15, currentYear - START_YEAR - 1);
};

export const totalPhotos = all.length;
export const styleCount = Object.keys(gallery).length;
export const yearsShooting = getYearsShooting();
export const sinceYear = (style) => {
  const years = (gallery[style] || []).map(yearOf).filter(Boolean);
  return years.length ? Math.min(...years) : null;
};
