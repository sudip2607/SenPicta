import React, { useEffect, useRef, useState } from "react";
import { sinceYear } from "../data/stats";
import { ChevronRight, Sparkles } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { Reveal } from "../components/ScrollFX";
import PhotoGallery from "../components/PhotoGallery";
import gallery from "../data/gallery.json";

export default function Portfolio() {
  const { theme } = useTheme();
  const [searchParams] = useSearchParams();
  const [activeStyle, setActiveStyle] = useState(searchParams.get("style") || "landscape");


  const photographyStyles = {
    landscape: {
      name: "Landscape",
      description: "Capturing the raw beauty of nature's grandeur",
      story: "From sprawling valleys to majestic mountain peaks, landscape photography is about finding the soul of a place. It's about waiting for the perfect light, the perfect moment when sky and earth align in harmony.",
      icon: "🏔️",
      images: 285,
      highlights: ["Golden hour magic", "Vast horizons", "Natural textures", "Weather drama"]
    },
    portrait: {
      name: "Portrait",
      description: "Stories written in the eyes of people",
      story: "Every face tells a story, every expression captures a moment of genuine human emotion. Portrait photography is about connection—between the camera, the subject, and the soul. It's intimate, it's honest, it's real.",
      icon: "👤",
      images: 340,
      highlights: ["Genuine expressions", "Intimate moments", "Character studies", "Emotional depth"]
    },
    macro: {
      name: "Macro",
      description: "Discovering worlds hidden in the smallest details",
      story: "Macro photography reveals what the naked eye cannot see. Dewdrops become planets, insect wings become stained glass windows. It's about patience, precision, and finding infinite beauty in the miniature.",
      icon: "🔍",
      images: 156,
      highlights: ["Minute details", "Extreme focus", "Hidden patterns", "Otherworldly textures"]
    },
    nightscape: {
      name: "NightScape",
      description: "Painting with the stars and darkness",
      story: "When the sun sets, another world awakens. Nightscape photography captures the dance of celestial bodies, the glow of city lights, and the profound silence of the dark. It's about seeing beyond what daylight shows.",
      icon: "🌌",
      images: 189,
      highlights: ["Starry skies", "Long exposures", "Light trails", "Milky way moments"]
    },
    street: {
      name: "Street Photography",
      description: "Capturing unscripted moments of everyday life",
      story: "Street photography is about being present. It's the decisive moment—the intersection of light, shadow, and human presence. It's honest, spontaneous, and unapologetically real. Every frame is a fleeting second preserved forever.",
      icon: "📸",
      images: 183,
      highlights: ["Candid moments", "Human stories", "Urban geometry", "Decisive moments"]
    }
  };

  const contentRef = useRef(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    if (contentRef.current) {
      const top = contentRef.current.getBoundingClientRect().top + window.scrollY - 150;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, [activeStyle]);

  useEffect(() => {
    const requested = searchParams.get("style");
    if (requested && photographyStyles[requested]) setActiveStyle(requested);
  }, [searchParams]);

  const photos = gallery[activeStyle] || [];
  const totalPhotos = Object.values(gallery).reduce((n, a) => n + a.length, 0);
  const selectedStyle = photographyStyles[activeStyle] || photographyStyles.landscape;
  const allStyles = Object.entries(photographyStyles);

  return (
    <div
      style={{ backgroundColor: theme.background }}
      className="min-h-screen font-sans transition-colors duration-500"
    >
      {/* Hero Section */}
      <section
        style={{
          backgroundColor: theme.light,
          borderBottomColor: theme.border
        }}
        className="relative py-10 md:py-14 px-4 md:px-6 overflow-hidden border-b transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-6 md:mb-8">
            <div
              style={{
                backgroundColor: `${theme.primary}11`,
                borderColor: theme.primary
              }}
              className="inline-flex items-center space-x-2 mb-6 px-4 py-2 border rounded-full"
            >
              <Sparkles className="w-4 h-4" style={{ color: theme.primary }} />
              <span style={{ color: theme.primary }} className="text-sm font-medium">
                My Visual Journey
              </span>
            </div>
            <h1
              style={{ backgroundImage: theme.gradientH }}
              className="text-5xl md:text-7xl font-light mb-6 pb-2 leading-tight bg-clip-text text-transparent"
            >
              Photography Styles
            </h1>
            <p
              style={{ color: theme.textMuted }}
              className="text-xl max-w-2xl leading-relaxed transition-colors duration-500"
            >
              Each lens tells a different story. Explore five distinct photographic styles, each capturing a unique perspective on the world around us.
            </p>
          </Reveal>

          {/* Total Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { value: String(totalPhotos), label: "Total Photographs" },
              { value: "5", label: "Distinct Styles" },
              { value: "2024", label: "Year Founded" }
            ].map((stat, i) => (
              <Reveal key={i} delay={i * 150}>
              <div
                style={{
                  backgroundColor: theme.background,
                  borderColor: theme.border
                }}
                className="p-6 rounded-xl border hover:border-opacity-100 transition-colors"
              >
                <div style={{ color: theme.text }} className="text-3xl md:text-4xl font-light mb-2 transition-colors duration-500">
                  {stat.value}
                </div>
                <p style={{ color: theme.textMuted }} className="text-sm transition-colors duration-500">
                  {stat.label}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Style Navigation */}
      <section
        style={{
          backgroundColor: theme.light,
          borderBottomColor: theme.border
        }}
        className="sticky top-16 z-40 border-b shadow-sm backdrop-blur-xl transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex overflow-x-auto space-x-2 py-4">
            {allStyles.map(([key, style]) => (
              <button
                key={key}
                onClick={() => setActiveStyle(key)}
                style={{
                  backgroundImage:
                    activeStyle === key
                      ? theme.gradientH
                      : "none",
                  backgroundColor: activeStyle === key ? undefined : theme.background,
                  color: activeStyle === key ? "white" : theme.textMuted,
                  borderColor: activeStyle === key ? "transparent" : theme.border
                }}
                className={`flex-shrink-0 px-6 py-3 rounded-lg font-medium text-sm transition-all duration-300 whitespace-nowrap border ${
                  activeStyle === key ? "shadow-lg" : "hover:border-opacity-100"
                }`}
              >
                <span className="mr-2">{style.icon}</span>
                {style.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Style Content */}
      <section
        ref={contentRef}
        style={{ backgroundColor: theme.background }}
        className="py-10 md:py-14 px-4 md:px-6 transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto">
          {/* Style Header */}
          <Reveal key={activeStyle} className="mb-8 md:mb-10">
            <div className="flex items-center space-x-4 mb-6">
              <div
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="w-16 h-16 rounded-xl flex items-center justify-center text-4xl shadow-lg"
              >
                {selectedStyle.icon}
              </div>
              <div>
                <h2 style={{ color: theme.text }} className="text-4xl md:text-5xl font-light transition-colors duration-500">
                  {selectedStyle.name}
                </h2>
                <p
                  style={{ color: theme.textMuted }}
                  className="text-lg mt-2 transition-colors duration-500"
                >
                  {selectedStyle.description}
                </p>
              </div>
            </div>

            {/* Full Story */}
            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="rounded-2xl p-8 md:p-12 border transition-colors duration-500"
            >
              <p
                style={{ color: theme.text }}
                className="text-lg leading-relaxed mb-8 transition-colors duration-500"
              >
                {selectedStyle.story}
              </p>

              {/* Stats Row */}
              <div
                style={{ borderBottomColor: theme.border }}
                className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8 pb-8 border-b transition-colors duration-500"
              >
                <div>
                  <div
                    style={{
                      backgroundImage: theme.gradientH,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}
                    className="text-3xl font-light mb-1"
                  >
                    {photos.length}
                  </div>
                  <p style={{ color: theme.textMuted }} className="text-sm transition-colors duration-500">
                    Photographs
                  </p>
                </div>
                <div>
                  <div style={{ color: theme.text }} className="text-3xl font-light mb-1 transition-colors duration-500">
                    {sinceYear(activeStyle) ?? "—"}
                  </div>
                  <p style={{ color: theme.textMuted }} className="text-sm transition-colors duration-500">
                    Shooting Since
                  </p>
                </div>
                <div>
                  <div style={{ color: theme.text }} className="text-3xl font-light mb-1 transition-colors duration-500">
                    ∞
                  </div>
                  <p style={{ color: theme.textMuted }} className="text-sm transition-colors duration-500">
                    Stories Captured
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h3 style={{ color: theme.text }} className="text-sm font-semibold uppercase tracking-wider mb-6 transition-colors duration-500">
                  Signature Elements
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {selectedStyle.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      style={{
                        backgroundColor: theme.background,
                        borderColor: theme.border
                      }}
                      className="p-4 rounded-lg border hover:border-opacity-100 transition-colors"
                    >
                      <p style={{ color: theme.text }} className="text-sm font-medium flex items-center transition-colors duration-500">
                        <span
                          style={{
                            backgroundImage: theme.gradientH
                          }}
                          className="w-2 h-2 rounded-full mr-3"
                        ></span>
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Gallery */}
          <div key={`g-${activeStyle}`} className="mb-8 md:mb-10">
            <Reveal>
              <h3 style={{ color: theme.text }} className="text-2xl font-light mb-8 transition-colors duration-500">
                Featured Works
              </h3>
            </Reveal>
            {photos.length > 0 ? (
              <PhotoGallery photos={photos} allowOffers={activeStyle !== "portrait"} />
            ) : (
              <div
                style={{
                  backgroundColor: `${theme.primary}11`,
                  borderColor: theme.primary
                }}
                className="text-center p-8 rounded-xl border transition-colors duration-500"
              >
                <p style={{ color: theme.text }} className="font-medium transition-colors duration-500">
                  📸 Photos Coming Soon
                </p>
                <p style={{ color: theme.textMuted }} className="text-sm mt-2 transition-colors duration-500">
                  The {selectedStyle.name.toLowerCase()} collection is being curated.
                </p>
              </div>
            )}
          </div>

          {/* Call to Action */}
          <div
            style={{
              backgroundImage: `linear-gradient(to right, ${theme.primary}22, ${theme.secondary}22)`
            }}
            className="rounded-2xl p-12 text-center transition-colors duration-500"
          >
            <h3 style={{ color: theme.text }} className="text-3xl font-light mb-4 transition-colors duration-500">
              Ready to Commission?
            </h3>
            <p
              style={{ color: theme.textMuted }}
              className="mb-8 max-w-2xl mx-auto transition-colors duration-500"
            >
              Whether it's a portrait session, event coverage, or licensing your favorite images, let's create something beautiful together.
            </p>
            <Link to="/contact" className="inline-flex">
              <button
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="inline-flex items-center space-x-2 px-8 py-4 text-white rounded-lg font-medium hover:shadow-lg hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <span>Get in Touch</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Other Styles Preview */}
      <section
        style={{
          backgroundColor: theme.light
        }}
        className="py-10 md:py-14 px-4 md:px-6 transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal>
          <h2
            style={{ color: theme.text }}
            className="text-3xl font-light mb-6 md:mb-8 text-center transition-colors duration-500"
          >
            Explore Other Styles
          </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allStyles
              .filter(([key]) => key !== activeStyle)
              .map(([key, style]) => (
                <button
                  key={key}
                  onClick={() => setActiveStyle(key)}
                  style={{
                    backgroundColor: theme.background,
                    borderColor: theme.border
                  }}
                  className="group relative p-8 rounded-2xl border hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div
                    style={{
                      backgroundImage: theme.gradientH
                    }}
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform"
                  >
                    {style.icon}
                  </div>
                  <h3
                    style={{ color: theme.text }}
                    className="text-xl font-semibold mb-2 text-left transition-colors duration-500"
                  >
                    {style.name}
                  </h3>
                  <p
                    style={{ color: theme.textMuted }}
                    className="text-sm text-left mb-4 transition-colors duration-500"
                  >
                    {style.description}
                  </p>
                  <div
                    style={{ color: theme.textMuted }}
                    className="text-sm font-medium transition-colors duration-500"
                  >
                    {(gallery[key] || []).length} photos
                  </div>
                </button>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
