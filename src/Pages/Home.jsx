import React, { useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Camera, Zap, Eye } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { Reveal, CountUp, useScrollProgress } from "../components/ScrollFX";

export default function Home() {
  const { theme } = useTheme();
  const heroRef = useRef(null);
  const heroContentRef = useRef(null);
  const heroBlobsRef = useRef(null);
  const stackRef = useRef(null);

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

  // Each panel shrinks and dims as the next one slides over it.
  const onStackScroll = useCallback(() => {
    const panels = stackRef.current?.children;
    if (!panels) return;
    const vh = window.innerHeight;
    for (let i = 0; i < panels.length - 1; i++) {
      const inner = panels[i].firstElementChild;
      const covered = Math.min(1, Math.max(0, 1 - panels[i + 1].getBoundingClientRect().top / vh));
      inner.style.transform = `scale(${1 - covered * 0.09})`;
      inner.style.opacity = String(1 - covered * 0.55);
    }
  }, []);
  useScrollProgress(stackRef, onStackScroll, "enter");

  const styles = [
    { name: "Landscape", slug: "landscape", icon: "🏔️", description: "Nature's grandeur in golden light" },
    { name: "Portrait", slug: "portrait", icon: "👤", description: "Stories written in human eyes" },
    { name: "Macro", slug: "macro", icon: "🔍", description: "Infinite beauty in the smallest details" },
    { name: "NightScape", slug: "nightscape", icon: "🌌", description: "Dancing with stars and darkness" },
    { name: "Street", slug: "street", icon: "📸", description: "Unscripted moments of life" }
  ];

  return (
    <div
      style={{ backgroundColor: theme.background }}
      className="min-h-screen font-sans transition-colors duration-500"
    >
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-24 pb-12 px-4 md:px-6 overflow-hidden">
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

        <div ref={heroContentRef} className="relative max-w-5xl mx-auto text-center will-change-transform">
          <Reveal delay={0} y={20}>
          <div
            style={{
              backgroundColor: `${theme.primary}11`,
              borderColor: theme.primary
            }}
            className="inline-flex items-center space-x-2 mb-6 px-4 py-2 border rounded-full"
          >
            <Sparkles className="w-4 h-4" style={{ color: theme.primary }} />
            <span style={{ color: theme.primary }} className="text-sm font-medium">
              Welcome to SenPicta
            </span>
          </div>
          </Reveal>

          <Reveal delay={150} y={50}>
          <h1
            style={{ color: theme.text }}
            className="text-6xl md:text-7xl lg:text-8xl font-light mb-6 leading-tight tracking-tight transition-colors duration-500"
          >
            Where Every Moment Becomes
            <span
              style={{
                backgroundImage: theme.gradientH
              }}
              className="bg-clip-text text-transparent ml-3"
            >
              A Story
            </span>
          </h1>
          </Reveal>
          <Reveal delay={350} y={30}>

          <p
            style={{ color: theme.textMuted }}
            className="text-xl md:text-2xl mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto transition-colors duration-500"
          >
            Professional photography across five distinct styles. From sprawling landscapes to intimate portraits, macro mysteries to cosmic nightscapes, and the decisive moments of street life.
          </p>
          </Reveal>

          <Reveal delay={500} y={30}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/portfolio" className="inline-flex">
              <button
                style={{
                  backgroundImage: theme.gradientH
                }}
                className="inline-flex items-center space-x-2 px-8 py-4 text-white rounded-lg font-medium hover:shadow-2xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <Link to="/contact" className="inline-flex">
              <button
                style={{
                  borderColor: theme.primary,
                  color: theme.text
                }}
                className="inline-flex items-center space-x-2 px-8 py-4 border-2 rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
          </Reveal>
        </div>

        <div
          style={{ color: theme.textMuted }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-xs tracking-[0.3em] uppercase"
        >
          <span>Scroll</span>
          <span
            style={{ backgroundImage: theme.gradientH }}
            className="mt-3 block w-px h-10 animate-pulse"
          ></span>
        </div>
      </section>

      {/* Photography Styles - stacking full-screen panels */}
      <section style={{ backgroundColor: theme.background }}>
        <Reveal className="text-center px-4 pt-16 pb-8">
          <h2
            style={{ color: theme.text }}
            className="text-4xl md:text-6xl font-light mb-6 transition-colors duration-500"
          >
            Five Perspectives, Infinite Stories
          </h2>
          <p
            style={{ color: theme.textMuted }}
            className="text-xl max-w-2xl mx-auto transition-colors duration-500"
          >
            Each photography style captures a unique vision of the world around us.
          </p>
        </Reveal>

        <div ref={stackRef}>
          {styles.map((style, index) => (
            <div key={style.name} className="sticky top-0 h-screen">
              <div
                style={{
                  backgroundColor: theme.light,
                  backgroundImage: `linear-gradient(${150 + index * 35}deg, ${theme.primary}${["18", "26", "1c", "2e", "20"][index]}, ${theme.secondary}${["26", "16", "2c", "1a", "30"][index]})`,
                  borderColor: theme.border
                }}
                className="h-full w-full pt-24 rounded-t-[2.5rem] border-t shadow-[0_-24px_60px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden will-change-transform"
              >
                <Link to={`/portfolio?style=${style.slug}`} className="group text-center px-6 max-w-4xl">
                  <div
                    style={{ color: theme.textMuted }}
                    className="text-sm tracking-[0.4em] uppercase mb-6"
                  >
                    {String(index + 1).padStart(2, "0")} / {String(styles.length).padStart(2, "0")}
                  </div>
                  <div className="text-7xl md:text-8xl mb-6 group-hover:scale-110 transition-transform duration-500">
                    {style.icon}
                  </div>
                  <h3
                    style={{ backgroundImage: theme.gradientH }}
                    className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tight bg-clip-text text-transparent mb-6 pb-2"
                  >
                    {style.name}
                  </h3>
                  <p
                    style={{ color: theme.textMuted }}
                    className="text-xl md:text-2xl mb-8 transition-colors duration-500"
                  >
                    {style.description}
                  </p>
                  <span
                    style={{ color: theme.primary }}
                    className="inline-flex items-center font-medium opacity-70 group-hover:opacity-100 transition-opacity"
                  >
                    View Collection <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section
        style={{ backgroundColor: theme.background }}
        className="py-12 md:py-12 md:py-10 md:py-12 px-4 md:px-6 transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8">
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
                <CountUp to={1153} />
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
                <CountUp to={24} duration={1400} />
              </div>
              <p style={{ color: theme.textMuted }} className="text-lg transition-colors duration-500">
                Months of Dedication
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
        className="py-12 md:py-12 md:py-10 md:py-12 px-4 md:px-6 transition-colors duration-500"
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
        className="py-12 md:py-12 md:py-10 md:py-12 px-4 md:px-6 transition-colors duration-500"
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
