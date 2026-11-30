import React, { useRef, useCallback, useState } from "react";
import gallery from "../data/gallery.json";
import { totalPhotos, yearsShooting } from "../data/stats";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Camera, Zap, Eye } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { Reveal, CountUp, useScrollProgress } from "../components/ScrollFX";
import { usePhotoOffer } from "../contexts/photoOffer";

export default function Home() {
  const { theme } = useTheme();
  const openOffer = usePhotoOffer();
  const heroRef = useRef(null);
  const heroContentRef = useRef(null);
  const heroBlobsRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const onHeroScroll = useCallback((p) => {
    if (heroContentRef.current) {
      heroContentRef.current.style.transform = `translateY(${p * 90}px) scale(${1 - p * 0.18})`;
      heroContentRef.current.style.opacity = String(Math.max(0, 1 - p * 1.5));
    }
    if (heroBlobsRef.current) {
      heroBlobsRef.current.style.transform = `translateY(${p * 220}px) scale(${1 + p * 0.4})`;
    }
  }, []);
  useScrollProgress(heroRef, onHeroScroll, "leave");

  const styles = [
    { name: "Landscape", slug: "landscape", tips: ["Wide angle", "Golden hour", "Tripod"], icon: "🏔️", description: "Nature's grandeur in golden light" },
    { name: "Portrait", slug: "portrait", tips: ["85mm", "Soft window light", "Shallow depth"], icon: "👤", description: "Stories written in human eyes" },
    { name: "Macro", slug: "macro", tips: ["1:1 magnification", "Focus stacking", "Patience"], icon: "🔍", description: "Infinite beauty in the smallest details" },
    { name: "NightScape", slug: "nightscape", tips: ["Long exposure", "Dark skies", "High ISO"], icon: "🌌", description: "Dancing with stars and darkness" },
    { name: "Street", slug: "street", tips: ["Candid", "35mm", "Decisive moment"], icon: "📸", description: "Unscripted moments of life" }
  ];

  return (
    <div
      style={{ backgroundColor: theme.background }}
      className="min-h-screen font-sans transition-colors duration-500"
    >
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-16 pb-24 sm:pt-20 sm:pb-20 px-3 sm:px-6 overflow-x-hidden">
        {/* Animated background gradient */}
        <div ref={heroBlobsRef} className="absolute inset-0 opacity-20 will-change-transform">
          <div
            style={{
              backgroundColor: `${theme.primary}44`
            }}
            className="absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
          ></div>
          <div
            style={{
              backgroundColor: `${theme.secondary}44`
            }}
            className="absolute top-40 right-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"
          ></div>
        </div>

        <div ref={heroContentRef} className="relative max-w-[980px] mx-auto text-center will-change-transform px-1 sm:px-0 pb-14 sm:pb-12">
          <Reveal delay={0} y={20}>
          <div
            style={{
              backgroundColor: `${theme.primary}11`,
              borderColor: theme.primary
            }}
            className="inline-flex items-center space-x-2 mb-3 sm:mb-6 px-3 sm:px-4 py-2 border rounded-full"
          >
            <Sparkles className="w-4 h-4" style={{ color: theme.primary }} />
            <span style={{ color: theme.primary }} className="text-xs sm:text-sm font-medium">
              Welcome to SenPicta
            </span>
          </div>
          </Reveal>

          <Reveal delay={150} y={50}>
          <h1
            style={{ color: theme.text }}
            className="max-w-[880px] mx-auto text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.9] sm:text-[3.1rem] md:text-[4.2rem] lg:text-[5.6rem] font-light mb-4 sm:mb-6 tracking-[-0.04em] transition-colors duration-500"
          >
            <span className="block leading-none">Where Every Moment</span>
            <span className="mt-1 flex items-end justify-center gap-2 sm:gap-3 leading-none whitespace-nowrap">
              <span className="inline-block leading-none align-bottom">Becomes</span>
              <span
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="inline-block leading-none align-bottom bg-clip-text text-transparent pr-[0.05em] whitespace-nowrap"
              >
                A Story
              </span>
            </span>
          </h1>
          </Reveal>
          <Reveal delay={350} y={30}>

          <p
            style={{ color: theme.textMuted }}
            className="text-base sm:text-xl md:text-2xl mb-5 md:mb-8 leading-[1.3] sm:leading-relaxed max-w-3xl mx-auto transition-colors duration-500"
          >
            Professional photography across five distinct styles. From sprawling landscapes to intimate portraits, macro mysteries to cosmic nightscapes, and the decisive moments of street life.
          </p>
          </Reveal>

          <Reveal delay={500} y={30}>
          <div className="grid grid-cols-2 gap-2.5 mx-auto mt-2 max-w-[320px] sm:max-w-[560px] sm:gap-4">
            <Link to="/portfolio" className="block min-w-0">
              <button
                type="button"
                style={{
                  backgroundImage: theme.gradientH,
                  backgroundColor: "transparent"
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 px-2.5 py-3 text-[0.68rem] sm:px-8 sm:gap-2 sm:text-base text-white rounded-lg font-medium hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
              >
                <span className="whitespace-nowrap">Explore Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
              </button>
            </Link>
            <Link to="/contact" className="block min-w-0">
              <button
                type="button"
                style={{
                  backgroundColor: "transparent",
                  borderColor: theme.primary,
                  color: theme.text
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 px-2.5 py-3 text-[0.68rem] sm:px-8 sm:gap-2 sm:text-base border-2 rounded-lg font-medium hover:shadow-lg hover:scale-[1.01] transition-all duration-300"
              >
                <span className="whitespace-nowrap">Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
              </button>
            </Link>
          </div>
          </Reveal>
        </div>

        <div
          style={{ color: theme.textMuted }}
          className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-[9px] sm:text-xs tracking-[0.22em] sm:tracking-[0.3em] uppercase pointer-events-none"
        >
          <span>Scroll</span>
          <span
            style={{ backgroundImage: theme.gradientH }}
            className="mt-2 sm:mt-3 block w-px h-8 sm:h-10 animate-pulse"
          ></span>
        </div>
      </section>

      {/* Photography Styles - interactive explorer */}
      <section style={{ backgroundColor: theme.background }} className="py-10 md:py-14 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-6 md:mb-8">
            <h2
              style={{ color: theme.text }}
              className="text-3xl md:text-5xl font-light mb-3 transition-colors duration-500"
            >
              Five Perspectives, Infinite Stories
            </h2>
            <p style={{ color: theme.textMuted }} className="text-base md:text-lg transition-colors duration-500">
              Hover or tap a style to explore it.
            </p>
          </Reveal>

          <div className="flex flex-col md:flex-row gap-2 md:gap-3 h-[560px] md:h-[440px]">
            {styles.map((style, index) => {
              const active = index === activeIdx;
              const cover = gallery[style.slug]?.[0];
              return (
                <Link
                  key={style.name}
                  to={`/portfolio?style=${style.slug}`}
                  onMouseEnter={() => {
                    if (!window.matchMedia("(hover: none)").matches) setActiveIdx(index);
                  }}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible")) setActiveIdx(index);
                  }}
                  onContextMenu={(e) => {
                    if (cover) {
                      e.preventDefault();
                      if (style.slug !== "portrait") openOffer(cover);
                    }
                  }}
                  onDragStart={(e) => e.preventDefault()}
                  onClick={(e) => {
                    if (!active && window.matchMedia("(hover: none)").matches) {
                      e.preventDefault();
                      setActiveIdx(index);
                    }
                  }}
                  style={{
                    flexGrow: active ? 5 : 1,
                    backgroundImage: `linear-gradient(150deg, ${theme.primary}, ${theme.secondary})`,
                    borderColor: theme.border
                  }}
                  className="relative flex-1 basis-0 min-h-0 min-w-0 rounded-2xl overflow-hidden border shadow-sm transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group"
                >
                  {cover && (
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      loading="lazy"
                      draggable="false"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-out ${
                        active ? "scale-110 opacity-100" : "scale-100 opacity-70 grayscale"
                      }`}
                    />
                  )}
                  <div
                    className={`absolute inset-0 transition-opacity duration-700 ${active ? "opacity-100" : "opacity-60"}`}
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.05) 60%)" }}
                  />

                  {/* collapsed label */}
                  <div
                    className={`absolute inset-0 flex md:flex-col items-center justify-center gap-3 text-white transition-opacity duration-500 ${
                      active ? "opacity-0 pointer-events-none" : "opacity-100 delay-200"
                    }`}
                  >
                    <span className="text-2xl">{style.icon}</span>
                    <span className="md:[writing-mode:vertical-rl] md:rotate-180 tracking-[0.25em] uppercase text-sm font-medium">
                      {style.name}
                    </span>
                  </div>

                  {/* expanded details */}
                  <div
                    className={`absolute inset-x-0 bottom-0 p-5 md:p-7 text-white transition-all duration-700 ${
                      active ? "opacity-100 translate-y-0 delay-300" : "opacity-0 translate-y-6 pointer-events-none"
                    }`}
                  >
                    <div className="text-xs tracking-[0.35em] uppercase opacity-80 mb-2">
                      {style.icon} {String(index + 1).padStart(2, "0")} / {String(styles.length).padStart(2, "0")}
                    </div>
                    <h3 style={{ color: "#fff" }} className="text-3xl md:text-5xl font-light mb-2">{style.name}</h3>
                    <p className="text-sm md:text-lg opacity-90 mb-4">{style.description}</p>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      {style.tips.map((t, i) => (
                        <span
                          key={t}
                          style={{ transitionDelay: active ? `${500 + i * 120}ms` : "0ms" }}
                          className={`px-3 py-1 rounded-full text-xs md:text-sm bg-white/15 backdrop-blur border border-white/25 transition-all duration-500 ${
                            active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm md:text-base">
                      <span className="opacity-90">
                        {active ? <CountUp to={gallery[style.slug]?.length || 0} duration={1200} /> : 0} photographs
                      </span>
                      <span className="inline-flex items-center font-medium">
                        View Collection <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        style={{ backgroundColor: theme.background }}
        className="py-10 md:py-12 px-4 md:px-6 transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delay={0} className="text-center">
              <div
                style={{
                  backgroundImage: theme.gradientH,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
                className="text-5xl md:text-6xl font-light mb-3"
              >
                <CountUp to={totalPhotos} />
              </div>
              <p style={{ color: theme.textMuted }} className="text-lg transition-colors duration-500">
                Photographs Captured
              </p>
              <div
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="mt-4 h-1 rounded-full max-w-xs mx-auto"
              ></div>
            </Reveal>
            <Reveal delay={150} className="text-center">
              <div
                style={{ color: theme.text }}
                className="text-5xl md:text-6xl font-light mb-3 transition-colors duration-500"
              >
                <CountUp to={yearsShooting} duration={1400} />
              </div>
              <p style={{ color: theme.textMuted }} className="text-lg transition-colors duration-500">
                Years of Shooting
              </p>
              <div
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="mt-4 h-1 rounded-full max-w-xs mx-auto"
              ></div>
            </Reveal>
            <Reveal delay={300} className="text-center">
              <div
                style={{ color: theme.text }}
                className="text-5xl md:text-6xl font-light mb-3 transition-colors duration-500"
              >
                ∞
              </div>
              <p style={{ color: theme.textMuted }} className="text-lg transition-colors duration-500">
                Stories to Tell
              </p>
              <div
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="mt-4 h-1 rounded-full max-w-xs mx-auto"
              ></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.primary}11, ${theme.secondary}11)`
        }}
        className="py-10 md:py-12 px-4 md:px-6 transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-8 md:mb-10 text-center">
            <h2 style={{ color: theme.text }} className="text-4xl md:text-5xl font-light mb-6 transition-colors duration-500">
              Why SenPicta
            </h2>
            <p
              style={{ color: theme.textMuted }}
              className="text-xl max-w-2xl mx-auto transition-colors duration-500"
            >
              A commitment to artistic excellence and your vision
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delay={0}>
            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="p-8 rounded-xl border h-full hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
              >
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 style={{ color: theme.text }} className="text-xl font-semibold mb-3 transition-colors duration-500">
                Artistic Vision
              </h3>
              <p style={{ color: theme.textMuted }} className="transition-colors duration-500">
                Every photograph is carefully composed to tell a compelling visual story with intention and emotion.
              </p>
            </div>
            </Reveal>

            <Reveal delay={150}>
            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="p-8 rounded-xl border h-full hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
              >
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h3 style={{ color: theme.text }} className="text-xl font-semibold mb-3 transition-colors duration-500">
                Technical Excellence
              </h3>
              <p style={{ color: theme.textMuted }} className="transition-colors duration-500">
                Professional-grade equipment combined with years of experience ensures stunning quality in every frame.
              </p>
            </div>
            </Reveal>

            <Reveal delay={300}>
            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="p-8 rounded-xl border h-full hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
              >
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 style={{ color: theme.text }} className="text-xl font-semibold mb-3 transition-colors duration-500">
                Creative Passion
              </h3>
              <p style={{ color: theme.textMuted }} className="transition-colors duration-500">
                A genuine love for photography drives every project, pushing creative boundaries and capturing magic.
              </p>
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{ backgroundColor: theme.background }}
        className="py-10 md:py-12 px-4 md:px-6 transition-colors duration-500"
      >
        <Reveal className="max-w-4xl mx-auto text-center">
          <h2 style={{ color: theme.text }} className="text-4xl md:text-6xl font-light mb-6 transition-colors duration-500">
            Ready to Collaborate?
          </h2>
          <p
            style={{ color: theme.textMuted }}
            className="text-xl mb-6 md:mb-8 transition-colors duration-500"
          >
            Whether you're looking for a portfolio session, event coverage, or licensing opportunities, let's create something extraordinary together.
          </p>
          <Link to="/contact" className="inline-flex">
            <button
              style={{
                backgroundImage: theme.gradientH
              }}
              className="inline-flex items-center space-x-2 px-8 py-4 text-white rounded-lg font-medium hover:shadow-2xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
