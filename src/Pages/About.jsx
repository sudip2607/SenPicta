import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Camera, Palette, Sun, Layout } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { Reveal, CountUp } from "../components/ScrollFX";
import { totalPhotos, styleCount, yearsShooting } from "../data/stats";

const skills = [
  { icon: Camera, title: "Photography", text: "Landscape, portrait, macro, nightscape and street photography" },
  { icon: Palette, title: "Editing & Retouching", text: "Professional post-processing and color grading" },
  { icon: Sun, title: "Lighting", text: "Natural and studio lighting techniques" },
  { icon: Layout, title: "Composition", text: "Visual storytelling through thoughtful framing" }
];

export default function About() {
  const { theme } = useTheme();

  return (
    <div
      style={{ backgroundColor: theme.background }}
      className="min-h-screen font-sans transition-colors duration-500"
    >
      {/* Header */}
      <section
        style={{ backgroundColor: theme.light, borderBottomColor: theme.border }}
        className="border-b py-12 md:py-10 md:py-12 transition-colors duration-500"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <Reveal>
            <h1
              style={{ backgroundImage: theme.gradientH }}
              className="text-5xl md:text-7xl font-light mb-6 pb-2 bg-clip-text text-transparent"
            >
              About
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <p style={{ color: theme.textMuted }} className="text-lg leading-relaxed transition-colors duration-500">
              Hello! I'm a passionate photographer dedicated to capturing authentic moments and telling visual stories.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 md:py-10 md:py-12">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Reveal>
              <h2 style={{ color: theme.text }} className="text-3xl md:text-4xl font-light mb-6 transition-colors duration-500">
                My Journey
              </h2>
              <p style={{ color: theme.textMuted }} className="leading-relaxed mb-4 transition-colors duration-500">
                Photography has been my passion for over a decade. I started with a simple camera and a dream to capture the beauty in everyday moments.
              </p>
              <p style={{ color: theme.textMuted }} className="leading-relaxed transition-colors duration-500">
                Today, I work with clients to create stunning visual memories that last a lifetime. Each project is approached with dedication and attention to detail.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div
                style={{ backgroundImage: theme.gradientH }}
                className="aspect-square rounded-3xl opacity-80 shadow-xl flex items-center justify-center text-white/90 text-7xl"
              >
                📷
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        style={{ backgroundColor: theme.light, borderColor: theme.border }}
        className="border-y py-10 md:py-12 transition-colors duration-500"
      >
        <div className="max-w-5xl mx-auto px-4 md:px-6 grid grid-cols-3 gap-6 text-center">
          {[
            { to: totalPhotos, label: "Photographs" },
            { to: styleCount, label: "Styles" },
            { to: yearsShooting, label: "Years Shooting" }
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 150}>
              <div
                style={{ backgroundImage: theme.gradientH }}
                className="text-4xl md:text-6xl font-light bg-clip-text text-transparent pb-1"
              >
                <CountUp to={stat.to} />
              </div>
              <p style={{ color: theme.textMuted }} className="mt-2 text-sm md:text-base">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="py-12 md:py-10 md:py-12">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <Reveal>
            <h2 style={{ color: theme.text }} className="text-3xl md:text-4xl font-light mb-6 md:mb-8 transition-colors duration-500">
              Skills & Expertise
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 2) * 150}>
                <div
                  style={{ backgroundColor: theme.light, borderColor: theme.border }}
                  className="h-full border p-8 rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    style={{ backgroundImage: theme.gradientH }}
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 style={{ color: theme.text }} className="text-xl font-semibold mb-2 transition-colors duration-500">
                    {title}
                  </h3>
                  <p style={{ color: theme.textMuted }} className="transition-colors duration-500">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{ backgroundColor: theme.light, borderTopColor: theme.border }}
        className="border-t py-12 md:py-10 md:py-12 transition-colors duration-500"
      >
        <Reveal className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 style={{ color: theme.text }} className="text-3xl font-light mb-6 transition-colors duration-500">
            Let's create something beautiful together
          </h2>
          <Link to="/contact" className="inline-flex">
            <button
              style={{ backgroundImage: theme.gradientH }}
              className="inline-flex items-center space-x-2 px-8 py-4 text-white rounded-lg font-medium hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
