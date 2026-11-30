import React, { useEffect, useMemo, useRef, useState } from "react";
import PhotoSwipe from "photoswipe";
import "photoswipe/dist/photoswipe.css";
import "./photo-gallery.css";
import { usePhotoOffer } from "../contexts/photoOffer";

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
export default function PhotoGallery({ photos, allowOffers = true }) {
  const cols = useColumns();
  const openOffer = usePhotoOffer();
  const lightbox = useRef(null);

  useEffect(() => () => lightbox.current?.destroy(), []);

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
    lightbox.current = pswp;
    let requestingOffer = false;
    const offerCurrentPhoto = () => {
      if (requestingOffer) return;
      requestingOffer = true;
      const selectedPhoto = photos[pswp.currIndex];
      pswp.on("destroy", () => openOffer(selectedPhoto));
      if (pswp.opener.isOpen) pswp.close();
      else pswp.on("openingAnimationEnd", () => pswp.close());
    };
    if (allowOffers) {
      pswp.on("uiRegister", () => {
        pswp.ui.registerElement({
          name: "offer",
          order: 8,
          isButton: true,
          title: "Request a paid download",
          html: "Paid Download",
          onClick: offerCurrentPhoto
        });
      });
    }
    pswp.on("bindEvents", () => {
      pswp.element.addEventListener("contextmenu", (e) => {
        if (e.target.closest(".pswp__img")) {
          e.preventDefault();
          if (allowOffers) offerCurrentPhoto();
        }
      });
      pswp.element.addEventListener("dragstart", (e) => e.preventDefault());
    });
    pswp.on("destroy", () => { if (lightbox.current === pswp) lightbox.current = null; });
    pswp.init();
  };

  return (
    <div className="flex gap-4 items-start">
      {columns.map((col, c) => (
        <div key={c} className="flex-1 flex flex-col gap-4 min-w-0">
          {col.items.map(({ photo, index }) => (
            <button
              type="button"
              key={photo.src}
              onClick={(e) => open(e, index)}
              onContextMenu={(e) => { e.preventDefault(); if (allowOffers) openOffer(photo); }}
              onDragStart={(e) => e.preventDefault()}
              className="block w-full p-0 border-0 bg-transparent text-left overflow-hidden rounded-xl group shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={photo.thumb}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                draggable="false"
                className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
