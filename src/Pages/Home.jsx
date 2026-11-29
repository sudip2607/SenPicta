import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Camera, Zap, Eye } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

export default function Home() {
  const { theme } = useTheme();

  const styles = [
    { name: "Landscape", icon: "🏔️", description: "Nature's grandeur in golden light" },
    { name: "Portrait", icon: "👤", description: "Stories written in human eyes" },
    { name: "Macro", icon: "🔍", description: "Infinite beauty in the smallest details" },
    { name: "NightScape", icon: "🌌", description: "Dancing with stars and darkness" },
    { name: "Street", icon: "📸", description: "Unscripted moments of life" }
  ];

  return (
    <div
      style={{ backgroundColor: theme.background }}
      className="min-h-screen font-sans transition-colors duration-500"
    >
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pb-32 px-4 md:px-6 overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 opacity-20">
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

        <div className="relative max-w-5xl mx-auto text-center">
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

          <h1
            style={{ color: theme.text }}
            className="text-6xl md:text-7xl lg:text-8xl font-light mb-6 leading-tight tracking-tight transition-colors duration-500"
          >
            Where Every Moment Becomes
            <span
              style={{
                backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`
              }}
              className="bg-clip-text text-transparent ml-3"
            >
              A Story
            </span>
          </h1>

          <p
            style={{ color: theme.textMuted }}
            className="text-xl md:text-2xl mb-12 leading-relaxed max-w-3xl mx-auto transition-colors duration-500"
          >
            Professional photography across five distinct styles. From sprawling landscapes to intimate portraits, macro mysteries to cosmic nightscapes, and the decisive moments of street life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/portfolio" className="inline-flex">
              <button
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`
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
        </div>
      </section>

      {/* Photography Styles Showcase */}
      <section className="py-20 md:py-32 px-4 md:px-6" style={{ backgroundColor: theme.light }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2
              style={{ color: theme.text }}
              className="text-4xl md:text-5xl font-light mb-6 transition-colors duration-500"
            >
              Five Perspectives, Infinite Stories
            </h2>
            <p
              style={{ color: theme.textMuted }}
              className="text-xl max-w-2xl mx-auto transition-colors duration-500"
            >
              Each photography style captures a unique vision of the world around us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {styles.map((style, index) => (
              <Link key={index} to="/portfolio" className="group">
                <div
                  style={{
                    backgroundColor: theme.background,
                    borderColor: theme.border
                  }}
                  className="p-8 rounded-2xl border hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                    {style.icon}
                  </div>
                  <h3 style={{ color: theme.text }} className="text-xl font-semibold mb-2 transition-colors duration-500">
                    {style.name}
                  </h3>
                  <p
                    style={{ color: theme.textMuted }}
                    className="text-sm leading-relaxed mb-4 transition-colors duration-500"
                  >
                    {style.description}
                  </p>
                  <div
                    style={{ color: theme.primary }}
                    className="flex items-center font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    View Collection <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        style={{ backgroundColor: theme.background }}
        className="py-20 md:py-32 px-4 md:px-6 transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="text-center">
              <div
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
                className="text-5xl md:text-6xl font-light mb-3"
              >
                1,153
              </div>
              <p style={{ color: theme.textMuted }} className="text-lg transition-colors duration-500">
                Photographs Captured
              </p>
              <div
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`
                }}
                className="mt-4 h-1 rounded-full max-w-xs mx-auto"
              ></div>
            </div>
            <div className="text-center">
              <div
                style={{ color: theme.text }}
                className="text-5xl md:text-6xl font-light mb-3 transition-colors duration-500"
              >
                24
              </div>
              <p style={{ color: theme.textMuted }} className="text-lg transition-colors duration-500">
                Months of Dedication
              </p>
              <div
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`
                }}
                className="mt-4 h-1 rounded-full max-w-xs mx-auto"
              ></div>
            </div>
            <div className="text-center">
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
                  backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`
                }}
                className="mt-4 h-1 rounded-full max-w-xs mx-auto"
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.primary}11, ${theme.secondary}11)`
        }}
        className="py-20 md:py-32 px-4 md:px-6 transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <h2 style={{ color: theme.text }} className="text-4xl md:text-5xl font-light mb-6 transition-colors duration-500">
              Why SenPicta
            </h2>
            <p
              style={{ color: theme.textMuted }}
              className="text-xl max-w-2xl mx-auto transition-colors duration-500"
            >
              A commitment to artistic excellence and your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="p-8 rounded-xl border hover:border-opacity-100 transition-colors"
            >
              <div
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`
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

            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="p-8 rounded-xl border hover:border-opacity-100 transition-colors"
            >
              <div
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`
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

            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="p-8 rounded-xl border hover:border-opacity-100 transition-colors"
            >
              <div
                style={{
                  backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`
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
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{ backgroundColor: theme.background }}
        className="py-20 md:py-32 px-4 md:px-6 transition-colors duration-500"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 style={{ color: theme.text }} className="text-4xl md:text-5xl font-light mb-6 transition-colors duration-500">
            Ready to Collaborate?
          </h2>
          <p
            style={{ color: theme.textMuted }}
            className="text-xl mb-12 transition-colors duration-500"
          >
            Whether you're looking for a portfolio session, event coverage, or licensing opportunities, let's create something extraordinary together.
          </p>
          <Link to="/contact" className="inline-flex">
            <button
              style={{
                backgroundImage: `linear-gradient(to right, ${theme.primary}, ${theme.secondary})`
              }}
              className="inline-flex items-center space-x-2 px-8 py-4 text-white rounded-lg font-medium hover:shadow-2xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
