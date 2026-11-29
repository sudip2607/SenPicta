import React, { useEffect, useMemo, useState } from "react";
import PhotoSwipe from "photoswipe";
import "photoswipe/dist/photoswipe.css";

const useColumns = () => {
  const calc = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
  const [cols, setCols] = useState(calc);
  useEffect(() => {
    const onResize = () => setCols(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return cols;
};

// Masonry grid that keeps photos in date order: each next photo goes to the shortest column.
// Clicking opens a full-screen PhotoSwipe lightbox that pages through the photos in the same order.
export default function PhotoGallery({ photos }) {
  const cols = useColumns();

  const columns = useMemo(() => {
    const out = Array.from({ length: cols }, () => ({ height: 0, items: [] }));
    photos.forEach((photo, index) => {
      const shortest = out.reduce((a, b) => (b.height < a.height ? b : a));
      shortest.items.push({ photo, index });
      shortest.height += photo.height / photo.width;
    });
    return out;
  }, [photos, cols]);

  const open = (event, index) => {
    event.preventDefault();
    const pswp = new PhotoSwipe({
      dataSource: photos.map((p) => ({ src: p.src, width: p.width, height: p.height, alt: p.alt })),
      index
    });
    pswp.init();
  };

  return (
    <div className="flex gap-4 items-start">
      {columns.map((col, c) => (
        <div key={c} className="flex-1 flex flex-col gap-4 min-w-0">
          {col.items.map(({ photo, index }) => (
            <a
              key={photo.src}
              href={photo.src}
              onClick={(e) => open(e, index)}
              className="block overflow-hidden rounded-xl group shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={photo.thumb}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      ))}
    </div>
  );
}
