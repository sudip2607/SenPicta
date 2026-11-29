import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Camera, Users, Compass, Sparkles } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { Reveal } from "../components/ScrollFX";

export default function Services() {
  const { theme } = useTheme();

  const services = [
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Event Photography",
      description: "Capture your special moments with professional quality and artistic vision. Weddings, parties, conferences, and more."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Portrait Sessions",
      description: "Professional portraits that showcase personality and style. Personal branding, corporate, or creative."
    },
    {
      icon: <Compass className="w-8 h-8" />,
      title: "Travel Photography",
      description: "Document your journeys with stunning visual storytelling. Destination coverage and adventure documentation."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Post-Processing",
      description: "Professional editing and color grading to bring your vision to life. Meticulous attention to detail."
    }
  ];

  return (
    <div
      style={{ backgroundColor: theme.background }}
      className="min-h-screen font-sans transition-colors duration-500"
    >
      {/* Header */}
      <section
        style={{
          backgroundColor: theme.light,
          borderBottomColor: theme.border
        }}
        className="border-b py-12 md:py-10 md:py-12 transition-colors duration-500"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <Reveal>
            <h1
              style={{ backgroundImage: theme.gradientH }}
              className="text-5xl md:text-7xl font-light mb-6 pb-2 bg-clip-text text-transparent"
            >
              Services
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <p style={{ color: theme.textMuted }} className="text-lg transition-colors duration-500">
              Professional photography tailored to your needs and vision
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services Grid */}
      <section
        style={{ backgroundColor: theme.background }}
        className="py-12 md:py-10 md:py-12 transition-colors duration-500"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Reveal key={index} delay={(index % 2) * 150}>
              <div
                style={{
                  backgroundColor: theme.light,
                  borderColor: theme.border
                }}
                className="h-full border p-8 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  style={{
                    color: theme.primary,
                    backgroundColor: `${theme.primary}11`
                  }}
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-colors duration-500"
                >
                  {service.icon}
                </div>
                <h3
                  style={{ color: theme.text }}
                  className="text-xl font-semibold mb-3 transition-colors duration-500"
                >
                  {service.title}
                </h3>
                <p style={{ color: theme.textMuted }} className="leading-relaxed transition-colors duration-500">
                  {service.description}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          backgroundColor: theme.light,
          borderTopColor: theme.border
        }}
        className="border-t py-12 md:py-10 md:py-12 transition-colors duration-500"
      >
        <Reveal className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2
            style={{ color: theme.text }}
            className="text-3xl font-light mb-6 transition-colors duration-500"
          >
            Let's create something beautiful together
          </h2>
          <p style={{ color: theme.textMuted }} className="mb-8 transition-colors duration-500">
            Every project is unique. Let's discuss your vision and create a custom package that brings your ideas to life.
          </p>
          <Link to="/contact" className="inline-flex">
            <button
              style={{
                backgroundImage: theme.gradientH
              }}
              className="inline-flex items-center space-x-2 px-8 py-4 text-white rounded-lg font-medium hover:shadow-2xl hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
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
