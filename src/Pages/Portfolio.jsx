import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { Button } from "../components/ui/button";

/** Photo gallery with masonry layout and lightbox */
export default function Portfolio() {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [likedPhotos, setLikedPhotos] = useState(new Set());

  const categories = [
    { id: "all", label: "All Collections" },
    { id: "landscape", label: "Landscapes" },
    { id: "portrait", label: "Portraits" },
    { id: "macro", label: "Macro" },
    { id: "nightscape", label: "Night Sky" },
    { id: "street", label: "Street" },
  ];

  // Load photos from local folders
  useEffect(() => {
    const loadPhotos = async () => {
      setIsLoading(true);
      try {
        const allPhotos = [];
        const folders = ["landscape", "portrait", "macro", "nightscape", "street"];

        // For now, using placeholder images from Unsplash
        // In production, these would come from your iCloud symlinks
        const placeholderPhotos = [
          // Landscape
          { id: "l1", category: "landscape", src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop", alt: "Mountain Landscape" },
          { id: "l2", category: "landscape", src: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=600&h=800&fit=crop", alt: "Desert Landscape" },
          { id: "l3", category: "landscape", src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop", alt: "Forest Landscape" },
          { id: "l4", category: "landscape", src: "https://images.unsplash.com/photo-1495854035989-cebdbdd97913?w=600&h=800&fit=crop", alt: "Sunset Landscape" },

          // Portrait
          { id: "p1", category: "portrait", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop", alt: "Portrait 1" },
          { id: "p2", category: "portrait", src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=800&fit=crop", alt: "Portrait 2" },
          { id: "p3", category: "portrait", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop", alt: "Portrait 3" },
          { id: "p4", category: "portrait", src: "https://images.unsplash.com/photo-1536882240095-0379873feb4e?w=600&h=800&fit=crop", alt: "Portrait 4" },

          // Macro
          { id: "m1", category: "macro", src: "https://images.unsplash.com/photo-1503803126881-be1540c40d1d?w=600&h=800&fit=crop", alt: "Macro 1" },
          { id: "m2", category: "macro", src: "https://images.unsplash.com/photo-1570541308623-37046b8935df?w=600&h=800&fit=crop", alt: "Macro 2" },
          { id: "m3", category: "macro", src: "https://images.unsplash.com/photo-1500618014603-d7cbb10d4e57?w=600&h=800&fit=crop", alt: "Macro 3" },
          { id: "m4", category: "macro", src: "https://images.unsplash.com/photo-1584299744809-20277f1c38ab?w=600&h=800&fit=crop", alt: "Macro 4" },

          // Night Sky
          { id: "n1", category: "nightscape", src: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=600&fit=crop", alt: "Night Sky 1" },
          { id: "n2", category: "nightscape", src: "https://images.unsplash.com/photo-1444080748397-f442aa95c3e5?w=800&h=600&fit=crop", alt: "Night Sky 2" },
          { id: "n3", category: "nightscape", src: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800&h=600&fit=crop", alt: "Night Sky 3" },
          { id: "n4", category: "nightscape", src: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=600&fit=crop", alt: "Night Sky 4" },

          // Street
          { id: "s1", category: "street", src: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&h=800&fit=crop", alt: "Street 1" },
          { id: "s2", category: "street", src: "https://images.unsplash.com/photo-1500126613408-ac8de11654bc?w=600&h=800&fit=crop", alt: "Street 2" },
          { id: "s3", category: "street", src: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&h=800&fit=crop", alt: "Street 3" },
          { id: "s4", category: "street", src: "https://images.unsplash.com/photo-1483389127117-b6a2102724ae?w=600&h=800&fit=crop", alt: "Street 4" },
        ];

        setPhotos(placeholderPhotos);
      } catch (error) {
        console.error("Error loading photos:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPhotos();
  }, []);

  // Filter photos by category
  const filteredPhotos = activeCategory === "all"
    ? photos
    : photos.filter(p => p.category === activeCategory);

  // Lightbox handlers
  const selectedPhoto = selectedPhotoIndex !== null ? filteredPhotos[selectedPhotoIndex] : null;

  const goToNextPhoto = () => {
    setSelectedPhotoIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  const goToPrevPhoto = () => {
    setSelectedPhotoIndex((prev) => 
      prev === 0 ? filteredPhotos.length - 1 : prev - 1
    );
  };

  const toggleLike = (photoId) => {
    setLikedPhotos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(photoId)) {
        newSet.delete(photoId);
      } else {
        newSet.add(photoId);
      }
      return newSet;
    });
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedPhoto) return;
      
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNextPhoto();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevPhoto();
      } else if (e.key === "Escape") {
        e.preventDefault();
        setSelectedPhotoIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto, filteredPhotos.length]);

  return (
    <div className="bg-brand-dark min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-primary mb-4">
            Photo <span className="text-brand-accent">Collections</span>
          </h1>
          <p className="text-brand-secondary text-lg max-w-2xl mx-auto">
            Explore my work organized by photography style and mood
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                setSelectedPhotoIndex(null);
              }}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-brand-accent text-brand-dark shadow-lg shadow-brand-accent/20"
                  : "bg-brand-dark-secondary text-brand-secondary border border-brand-accent/30 hover:border-brand-accent hover:text-brand-accent"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center min-h-96">
            <div className="text-center">
              <div className="w-12 h-12 border-3 border-brand-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-brand-secondary">Loading photos...</p>
            </div>
          </div>
        )}

        {/* Masonry Grid */}
        {!isLoading && filteredPhotos.length > 0 && (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
            {filteredPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className="break-inside-avoid mb-6 group cursor-pointer"
                onClick={() => setSelectedPhotoIndex(index)}
              >
                <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* Image */}
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <p className="text-brand-accent text-sm font-medium capitalize">
                          {photo.category}
                        </p>
                        <p className="text-brand-primary font-semibold">{photo.alt}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(photo.id);
                        }}
                        className="ml-2 p-2 rounded-full bg-brand-accent/20 hover:bg-brand-accent/40 transition-colors"
                      >
                        <Heart
                          className={`w-5 h-5 transition-all ${
                            likedPhotos.has(photo.id)
                              ? "fill-brand-accent text-brand-accent"
                              : "text-brand-primary"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Click hint */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-brand-accent/20 backdrop-blur-sm px-4 py-2 rounded-full">
                      <p className="text-brand-primary font-medium text-sm">View Full Size</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredPhotos.length === 0 && (
          <div className="text-center py-16">
            <p className="text-brand-secondary text-lg">
              No photos found in this category.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-brand-dark/95 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-brand-accent/20 hover:bg-brand-accent/40 transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-6 h-6 text-brand-primary" />
          </button>

          {/* Main Image Container */}
          <div className="flex-1 flex items-center justify-center max-w-5xl w-full">
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
            />
          </div>

          {/* Photo Info */}
          <div className="mt-6 text-center max-w-2xl">
            <p className="text-brand-accent font-medium capitalize mb-2">
              {selectedPhoto.category}
            </p>
            <h2 className="text-2xl font-bold text-brand-primary mb-4">
              {selectedPhoto.alt}
            </h2>
            <p className="text-brand-secondary text-sm mb-6">
              {selectedPhotoIndex + 1} of {filteredPhotos.length}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-6 mt-6">
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevPhoto();
              }}
              className="p-2 rounded-full bg-brand-accent/20 hover:bg-brand-accent/40 transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6 text-brand-primary" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleLike(selectedPhoto.id);
              }}
              className="p-3 rounded-full bg-brand-accent/20 hover:bg-brand-accent/40 transition-colors"
              aria-label="Like photo"
            >
              <Heart
                className={`w-6 h-6 transition-all ${
                  likedPhotos.has(selectedPhoto.id)
                    ? "fill-brand-accent text-brand-accent"
                    : "text-brand-primary"
                }`}
              />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNextPhoto();
              }}
              className="p-2 rounded-full bg-brand-accent/20 hover:bg-brand-accent/40 transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6 text-brand-primary" />
            </button>
          </div>

          {/* Instructions */}
          <div className="text-center text-brand-secondary text-sm mt-6">
            <p>Use arrow keys to navigate • Press ESC to close</p>
          </div>
        </div>
      )}

      <style>{`
        @supports (columns: 1) {
          .columns-1 { columns: 1; }
        }
        @media (min-width: 768px) {
          .columns-2 { columns: 2; }
        }
        @media (min-width: 1024px) {
          .columns-3 { columns: 3; }
        }
      `}</style>
    </div>
  );
}
