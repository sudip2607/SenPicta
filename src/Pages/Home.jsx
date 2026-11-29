import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import { Button } from "../components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [displayedPhotos, setDisplayedPhotos] = useState([]);

  // Load sample photos from local folders
  useEffect(() => {
    const photoFolders = ['landscape', 'macro', 'portrait', 'street', 'nightscape'];
    const photos = [];
    
    // Load 2-3 photos from each folder for hero masonry
    photoFolders.forEach((folder) => {
      for (let i = 1; i <= 3; i++) {
        photos.push({
          id: `${folder}-${i}`,
          folder: folder,
          src: `/src/assets/photos/${folder}/${i}.jpg`,
          alt: `${folder} photo ${i}`
        });
      }
    });
    
    setDisplayedPhotos(photos);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-brand-dark min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated background gradient */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-brand-accent/5 via-brand-dark to-brand-dark"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          {/* Animated title */}
          <div className="mb-6 overflow-hidden">
            <h1 
              className="text-5xl md:text-7xl font-bold text-brand-primary leading-tight"
              style={{
                animation: 'fadeInUp 0.8s ease-out forwards',
                animationDelay: '0.1s',
                opacity: 0
              }}
            >
              SenPicta
            </h1>
            <p 
              className="text-2xl md:text-3xl text-brand-accent mt-4 font-light tracking-wider"
              style={{
                animation: 'fadeInUp 0.8s ease-out forwards',
                animationDelay: '0.3s',
                opacity: 0
              }}
            >
              Photography by Sudip Sen
            </p>
          </div>

          {/* Tagline */}
          <p 
            className="text-lg md:text-xl text-brand-secondary mb-8 max-w-2xl mx-auto leading-relaxed"
            style={{
              animation: 'fadeInUp 0.8s ease-out forwards',
              animationDelay: '0.5s',
              opacity: 0
            }}
          >
            Stories captured through light and shadow. Exploring landscapes, portraits, 
            macro wonders, urban scenes, and the magic of the night sky.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            style={{
              animation: 'fadeInUp 0.8s ease-out forwards',
              animationDelay: '0.7s',
              opacity: 0
            }}
          >
            <Link to={createPageUrl("Portfolio")}>
              <Button className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-brand-accent/20">
                Explore Portfolio
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to={createPageUrl("Contact")}>
              <Button className="w-full sm:w-auto border-2 border-brand-accent hover:bg-brand-accent hover:text-brand-dark text-brand-accent font-semibold px-8 py-3 rounded-lg transition-all duration-300">
                Get in Touch
              </Button>
            </Link>
          </div>

          {/* Scroll indicator */}
          <div 
            className="flex justify-center mt-16"
            style={{
              animation: 'bounce 2s infinite',
              animationDelay: '1s'
            }}
          >
            <ChevronDown className="w-6 h-6 text-brand-accent opacity-70" />
          </div>
        </div>
      </section>

      {/* ===== MASONRY PREVIEW SECTION ===== */}
      <section className="relative py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-brand-primary mb-6">
            Featured <span className="text-brand-accent">Collections</span>
          </h2>
          <p className="text-center text-brand-secondary mb-16 text-lg max-w-2xl mx-auto">
            Discover my work organized by photography style and mood
          </p>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {/* Landscape - large */}
            <Link
              to={createPageUrl("Portfolio") + "?genre=Landscape"}
              className="lg:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-lg h-96 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
                alt="Landscape Photography"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-20">
                <div>
                  <h3 className="text-2xl font-bold text-brand-primary">Landscapes</h3>
                  <p className="text-brand-accent">Vast vistas & natural beauty</p>
                </div>
              </div>
            </Link>

            {/* Portrait */}
            <Link
              to={createPageUrl("Portfolio") + "?genre=Portrait"}
              className="group relative overflow-hidden rounded-lg h-72 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop"
                alt="Portrait Photography"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-20">
                <div>
                  <h3 className="text-xl font-bold text-brand-primary">Portraits</h3>
                  <p className="text-brand-accent text-sm">People & personality</p>
                </div>
              </div>
            </Link>

            {/* Macro */}
            <Link
              to={createPageUrl("Portfolio") + "?genre=Macro"}
              className="group relative overflow-hidden rounded-lg h-72 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <img
                src="https://images.unsplash.com/photo-1503803126881-be1540c40d1d?w=400&h=600&fit=crop"
                alt="Macro Photography"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-20">
                <div>
                  <h3 className="text-xl font-bold text-brand-primary">Macro</h3>
                  <p className="text-brand-accent text-sm">Tiny wonders</p>
                </div>
              </div>
            </Link>

            {/* Street */}
            <Link
              to={createPageUrl("Portfolio") + "?genre=Street"}
              className="group relative overflow-hidden rounded-lg h-72 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <img
                src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=600&fit=crop"
                alt="Street Photography"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-20">
                <div>
                  <h3 className="text-xl font-bold text-brand-primary">Street</h3>
                  <p className="text-brand-accent text-sm">Urban moments</p>
                </div>
              </div>
            </Link>

            {/* NightScape - large */}
            <Link
              to={createPageUrl("Portfolio") + "?genre=NightScape"}
              className="lg:col-span-2 group relative overflow-hidden rounded-lg h-72 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <img
                src="https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=400&fit=crop"
                alt="Night Sky Photography"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-20">
                <div>
                  <h3 className="text-2xl font-bold text-brand-primary">NightScape</h3>
                  <p className="text-brand-accent">Stars, lights & magic</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="py-20 px-4 md:px-8 bg-brand-dark-secondary/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-brand-primary">
            About <span className="text-brand-accent">My Work</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand-secondary text-lg mb-6 leading-relaxed">
                Hello! I'm Sudip Sen, a passionate photographer who captures the world through light, 
                shadow, and genuine moments. Every photograph tells a story, and I believe in preserving 
                those moments that inspire, move, and connect us.
              </p>
              <p className="text-brand-secondary text-lg mb-6 leading-relaxed">
                Whether it's the majestic beauty of landscapes, the depth in portraits, the intricate 
                details in macro, the candid stories of streets, or the mystique of nightscapes—I bring 
                my unique perspective to each genre.
              </p>
              <p className="text-brand-secondary text-lg leading-relaxed">
                I'd love to work with you! Whether you're looking for professional photography, prints, 
                or just want to share appreciation for visual storytelling, let's connect.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-brand-dark rounded-lg p-6 border border-brand-accent/30 hover:border-brand-accent transition-colors">
                <div className="text-3xl font-bold text-brand-accent mb-2">1000+</div>
                <div className="text-brand-secondary">Photographs</div>
              </div>
              <div className="bg-brand-dark rounded-lg p-6 border border-brand-accent/30 hover:border-brand-accent transition-colors">
                <div className="text-3xl font-bold text-brand-accent mb-2">5</div>
                <div className="text-brand-secondary">Collections</div>
              </div>
              <div className="bg-brand-dark rounded-lg p-6 border border-brand-accent/30 hover:border-brand-accent transition-colors">
                <div className="text-3xl font-bold text-brand-accent mb-2">10+</div>
                <div className="text-brand-secondary">Years Experience</div>
              </div>
              <div className="bg-brand-dark rounded-lg p-6 border border-brand-accent/30 hover:border-brand-accent transition-colors">
                <div className="text-3xl font-bold text-brand-accent mb-2">∞</div>
                <div className="text-brand-secondary">Passion</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-brand-primary">
            Ready to Explore?
          </h2>
          <p className="text-brand-secondary text-lg mb-8 leading-relaxed">
            Browse my complete portfolio, purchase prints, or get in touch for commissioned work.
          </p>
          <Link to={createPageUrl("Portfolio")}>
            <Button className="bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-brand-accent/20 text-lg">
              View Full Portfolio
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
}
