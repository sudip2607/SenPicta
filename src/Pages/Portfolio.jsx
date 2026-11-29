import React, { useState } from "react";
import { ChevronRight, Sparkles } from "lucide-react";

export default function Portfolio() {
  const [activeStyle, setActiveStyle] = useState("landscape");

  // Photography styles with stories
  const photographyStyles = {
    landscape: {
      name: "Landscape",
      description: "Capturing the raw beauty of nature's grandeur",
      story:
        "From sprawling valleys to majestic mountain peaks, landscape photography is about finding the soul of a place. It's about waiting for the perfect light, the perfect moment when sky and earth align in harmony.",
      icon: "🏔️",
      images: 285,
      color: "from-emerald-500 to-teal-500",
      highlights: [
        "Golden hour magic",
        "Vast horizons",
        "Natural textures",
        "Weather drama"
      ]
    },
    portrait: {
      name: "Portrait",
      description: "Stories written in the eyes of people",
      story:
        "Every face tells a story, every expression captures a moment of genuine human emotion. Portrait photography is about connection—between the camera, the subject, and the soul. It's intimate, it's honest, it's real.",
      icon: "👤",
      images: 340,
      color: "from-rose-500 to-pink-500",
      highlights: [
        "Genuine expressions",
        "Intimate moments",
        "Character studies",
        "Emotional depth"
      ]
    },
    macro: {
      name: "Macro",
      description: "Discovering worlds hidden in the smallest details",
      story:
        "Macro photography reveals what the naked eye cannot see. Dewdrops become planets, insect wings become stained glass windows. It's about patience, precision, and finding infinite beauty in the miniature.",
      icon: "🔍",
      images: 156,
      color: "from-violet-500 to-purple-500",
      highlights: [
        "Minute details",
        "Extreme focus",
        "Hidden patterns",
        "Otherworldly textures"
      ]
    },
    nightscape: {
      name: "NightScape",
      description: "Painting with the stars and darkness",
      story:
        "When the sun sets, another world awakens. Nightscape photography captures the dance of celestial bodies, the glow of city lights, and the profound silence of the dark. It's about seeing beyond what daylight shows.",
      icon: "🌌",
      images: 189,
      color: "from-indigo-600 to-blue-600",
      highlights: [
        "Starry skies",
        "Long exposures",
        "Light trails",
        "Milky way moments"
      ]
    },
    street: {
      name: "Street Photography",
      description: "Capturing unscripted moments of everyday life",
      story:
        "Street photography is about being present. It's the decisive moment—the intersection of light, shadow, and human presence. It's honest, spontaneous, and unapologetically real. Every frame is a fleeting second preserved forever.",
      icon: "📸",
      images: 183,
      color: "from-amber-500 to-orange-500",
      highlights: [
        "Candid moments",
        "Human stories",
        "Urban geometry",
        "Decisive moments"
      ]
    }
  };

  const selectedStyle = photographyStyles[activeStyle];
  const allStyles = Object.entries(photographyStyles);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4 md:px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center space-x-2 mb-6 px-4 py-2 bg-blue-50 rounded-full">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">Our Visual Journey</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-light text-slate-900 mb-6 leading-tight">
              Photography Styles
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
              Each lens tells a different story. Explore five distinct photographic styles, each capturing a unique perspective on the world around us.
            </p>
          </div>

          {/* Total Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            <div className="p-6 bg-white rounded-xl border border-slate-200/50 hover:border-slate-200 transition-colors">
              <div className="text-3xl md:text-4xl font-light text-slate-900 mb-2">1,153</div>
              <p className="text-sm text-slate-600">Total Photographs</p>
            </div>
            <div className="p-6 bg-white rounded-xl border border-slate-200/50 hover:border-slate-200 transition-colors">
              <div className="text-3xl md:text-4xl font-light text-slate-900 mb-2">5</div>
              <p className="text-sm text-slate-600">Distinct Styles</p>
            </div>
            <div className="p-6 bg-white rounded-xl border border-slate-200/50 hover:border-slate-200 transition-colors col-span-2 md:col-span-1">
              <div className="text-3xl md:text-4xl font-light text-slate-900 mb-2">2024</div>
              <p className="text-sm text-slate-600">Year Founded</p>
            </div>
          </div>
        </div>
      </section>

      {/* Style Navigation */}
      <section className="sticky top-16 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex overflow-x-auto space-x-2 py-4">
            {allStyles.map(([key, style]) => (
              <button
                key={key}
                onClick={() => setActiveStyle(key)}
                className={`flex-shrink-0 px-6 py-3 rounded-lg font-medium text-sm transition-all duration-300 whitespace-nowrap ${
                  activeStyle === key
                    ? `bg-gradient-to-r ${style.color} text-white shadow-lg`
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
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
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Style Header */}
          <div className="mb-16">
            <div className="flex items-center space-x-4 mb-6">
              <div className={`w-16 h-16 bg-gradient-to-br ${selectedStyle.color} rounded-xl flex items-center justify-center text-4xl shadow-lg`}>
                {selectedStyle.icon}
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl font-light text-slate-900">
                  {selectedStyle.name}
                </h2>
                <p className="text-lg text-slate-600 mt-2">{selectedStyle.description}</p>
              </div>
            </div>

            {/* Full Story */}
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 md:p-12 border border-slate-200/50">
              <p className="text-lg text-slate-700 leading-relaxed mb-8">
                {selectedStyle.story}
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8 pb-8 border-b border-slate-200">
                <div>
                  <div className={`text-3xl font-light bg-gradient-to-r ${selectedStyle.color} bg-clip-text text-transparent mb-1`}>
                    {selectedStyle.images}
                  </div>
                  <p className="text-sm text-slate-600">Photographs</p>
                </div>
                <div>
                  <div className="text-3xl font-light text-slate-900 mb-1">24</div>
                  <p className="text-sm text-slate-600">Months of Work</p>
                </div>
                <div>
                  <div className="text-3xl font-light text-slate-900 mb-1">∞</div>
                  <p className="text-sm text-slate-600">Stories Captured</p>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-6">
                  Signature Elements
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {selectedStyle.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="p-4 bg-white rounded-lg border border-slate-200/50 hover:border-slate-300 transition-colors"
                    >
                      <p className="text-sm font-medium text-slate-900 flex items-center">
                        <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${selectedStyle.color} mr-3`}></span>
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Gallery Placeholder (Ready for Photos) */}
          <div className="mb-16">
            <h3 className="text-2xl font-light text-slate-900 mb-8">Featured Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Placeholder Cards */}
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl bg-gradient-to-br ${selectedStyle.color} opacity-10 flex items-center justify-center cursor-pointer hover:opacity-15 transition-opacity`}
                >
                  <span className="text-6xl opacity-30">{selectedStyle.icon}</span>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center p-8 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-blue-900 font-medium">📸 Photos Loading Soon</p>
              <p className="text-blue-700 text-sm mt-2">Your collection of {selectedStyle.images} {selectedStyle.name.toLowerCase()} photographs will appear here.</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-12 text-center">
            <h3 className="text-3xl font-light text-white mb-4">Ready to Commission?</h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
              Whether it's a portrait session, event coverage, or licensing your favorite images, let's create something beautiful together.
            </p>
            <button className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300">
              <span>Get in Touch</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Other Styles Preview */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-light text-slate-900 mb-12 text-center">Explore Other Styles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allStyles
              .filter(([key]) => key !== activeStyle)
              .map(([key, style]) => (
                <button
                  key={key}
                  onClick={() => setActiveStyle(key)}
                  className="group relative p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200/50 hover:border-slate-300 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${style.color} rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                    {style.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2 text-left">
                    {style.name}
                  </h3>
                  <p className="text-sm text-slate-600 text-left mb-4">
                    {style.description}
                  </p>
                  <div className="text-sm font-medium text-slate-700">
                    {style.images} photos
                  </div>
                </button>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
