import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Portfolio() {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const loadPhotos = async () => {
      try {
        const response = await fetch("/photos-manifest.json");
        const manifest = await response.json();
        
        // Flatten all photos with their metadata
        const allPhotos = [];
        Object.entries(manifest.categories).forEach(([category, events]) => {
          events.forEach(event => {
            event.photos.forEach(photo => {
              allPhotos.push({
                ...photo,
                category,
                event: event.event,
              });
            });
          });
        });
        
        setPhotos(allPhotos);
      } catch (error) {
        console.error("Error loading photos:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPhotos();
  }, []);

  const categories = ["all", "2024", "2023", "2022", "2021", "2020", "2017", "2016"];
  
  const filteredPhotos =
    activeCategory === "all"
      ? photos
      : photos.filter(photo => photo.category === activeCategory);

  const handleNext = () => {
    setSelectedPhotoIndex((prev) =>
      prev === null ? 0 : (prev + 1) % filteredPhotos.length
    );
  };

  const handlePrev = () => {
    setSelectedPhotoIndex((prev) =>
      prev === null ? 0 : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-brand-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-accent mx-auto mb-4"></div>
          <p className="text-brand-secondary">Loading your photography collection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Header */}
      <section className="border-b border-brand-accent/20 py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-brand-primary mb-4">
              Photography
            </h1>
            <p className="text-lg text-brand-secondary">
              {photos.length} moments captured
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-sm transition-all font-medium text-sm tracking-wide ${
                  activeCategory === cat
                    ? "bg-brand-accent text-brand-dark shadow-lg shadow-brand-accent/30"
                    : "bg-transparent text-brand-secondary border border-brand-accent/30 hover:border-brand-accent/60 hover:text-brand-primary"
                }`}
              >
                {cat === "all" ? "All" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-secondary text-lg">No photos in this collection.</p>
          </div>
        ) : (
          <>
            <p className="text-brand-secondary text-sm mb-8">
              {filteredPhotos.length} photos
            </p>
            
            {/* Masonry Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
              {filteredPhotos.map((photo, index) => (
                <div
                  key={`${photo.path}-${index}`}
                  onClick={() => setSelectedPhotoIndex(index)}
                  className="group relative overflow-hidden bg-brand-secondary cursor-pointer transition-transform duration-300 hover:scale-105"
                  style={{ aspectRatio: "1" }}
                >
                  <img
                    src={photo.path}
                    alt={photo.filename}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%232a2a2a' width='100' height='100'/%3E%3Ctext x='50' y='50' font-size='12' fill='%23b0b0b0' text-anchor='middle' dy='.3em'%3EPhoto not found%3C/text%3E%3C/svg%3E";
                    }}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Lightbox Modal */}
      {selectedPhotoIndex !== null && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-6 right-6 text-brand-primary hover:text-brand-accent transition-colors p-2"
            aria-label="Close"
          >
            <X size={32} />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-primary hover:text-brand-accent transition-colors p-2"
            aria-label="Previous"
          >
            <ChevronLeft size={40} />
          </button>

          <div className="text-center max-w-4xl mx-auto">
            <img
              src={filteredPhotos[selectedPhotoIndex]?.path}
              alt="Gallery view"
              className="max-w-full max-h-[70vh] object-contain mx-auto mb-6"
            />
            
            <div className="text-brand-secondary text-sm">
              <p>{selectedPhotoIndex + 1} of {filteredPhotos.length}</p>
              <p className="text-xs mt-2 text-brand-secondary/60">
                {filteredPhotos[selectedPhotoIndex]?.event}
              </p>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-brand-primary hover:text-brand-accent transition-colors p-2"
            aria-label="Next"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </div>
  );
}
