import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Portfolio() {
  const [collections, setCollections] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const loadCollections = async () => {
      try {
        const response = await fetch("/photos-manifest.json");
        const manifest = await response.json();
        
        const allCollections = [];
        Object.entries(manifest.categories).forEach(([category, events]) => {
          events.forEach(event => {
            allCollections.push({
              id: `${category}-${event.event}`,
              name: event.event,
              category: category,
              count: event.count,
            });
          });
        });
        
        setCollections(allCollections);
      } catch (error) {
        console.error("Error loading collections:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCollections();
  }, []);

  const categories = ["all", "2024", "2023", "2022", "2021", "2020", "2017", "2016"];
  
  const filteredCollections =
    activeCategory === "all"
      ? collections
      : collections.filter(col => col.category === activeCategory);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-accent mx-auto mb-4"></div>
          <p className="text-brand-gray">Loading collections...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Header */}
      <section className="border-b border-brand-border py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-light text-brand-dark mb-4">
              Portfolio
            </h1>
            <p className="text-lg text-brand-gray">
              {filteredCollections.reduce((sum, col) => sum + col.count, 0)} photographs across {filteredCollections.length} collections
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => {
              const count = collections.filter(c => c.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-brand-dark text-brand-light"
                      : "bg-brand-light text-brand-gray border border-brand-border hover:border-brand-dark"
                  }`}
                >
                  {cat === "all" ? "All" : cat} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        {filteredCollections.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-gray text-lg">No collections in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCollections.map((collection) => (
              <div
                key={collection.id}
                onClick={() => setSelectedCollection(collection)}
                className="group relative overflow-hidden bg-gradient-to-br from-brand-border to-brand-bg border border-brand-border cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-brand-dark"
                style={{ aspectRatio: "1" }}
              >
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <div className="text-4xl font-light text-brand-accent mb-4">
                    📸
                  </div>
                  <h3 className="text-lg font-medium text-brand-dark mb-2 line-clamp-2">
                    {collection.name}
                  </h3>
                  <p className="text-sm text-brand-gray">
                    {collection.count} photos
                  </p>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/5 transition-colors duration-300" />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Collection Detail Modal */}
      {selectedCollection && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedCollection(null)}
            className="absolute top-6 right-6 text-brand-light hover:text-brand-accent transition-colors p-2"
            aria-label="Close"
          >
            <X size={32} />
          </button>

          <div className="text-center max-w-2xl mx-auto">
            <div className="text-6xl mb-6">📸</div>
            <h2 className="text-3xl font-light text-brand-light mb-4">
              {selectedCollection.name}
            </h2>
            <p className="text-brand-light/80 text-lg mb-8">
              {selectedCollection.count} photographs in this collection
            </p>
            <div className="text-brand-light/60 text-sm">
              <p className="mb-4">Coming soon: Individual photo gallery</p>
              <p>Upload your photos to Cloudinary to display them here</p>
            </div>
            
            <button
              onClick={() => setSelectedCollection(null)}
              className="mt-8 px-6 py-2 bg-brand-light text-brand-dark font-medium hover:bg-brand-light/90 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
