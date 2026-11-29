import React, { useEffect, useRef } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/dist/photoswipe.css";

// Masonry-style grid of photos that open in a full-screen PhotoSwipe lightbox.
export default function PhotoGallery({ photos, galleryId }) {
  const ref = useRef(null);

  useEffect(() => {
    const lightbox = new PhotoSwipeLightbox({
      gallery: ref.current,
      children: "a",
      pswpModule: () => import("photoswipe")
    });
    lightbox.init();
    return () => lightbox.destroy();
  }, [photos]);

  return (
    <div ref={ref} id={galleryId} className="columns-2 md:columns-3 gap-4 [&>a]:mb-4">
      {photos.map((p) => (
        <a
          key={p.src}
          href={p.src}
          data-pswp-width={p.width}
          data-pswp-height={p.height}
          className="block overflow-hidden rounded-xl break-inside-avoid group shadow-sm hover:shadow-xl transition-shadow duration-300"
        >
          <img
            src={p.thumb}
            alt={p.alt}
            width={p.width}
            height={p.height}
            loading="lazy"
            className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
          />
        </a>
      ))}
    </div>
  );
}
