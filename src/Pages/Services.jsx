import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

export default function Services() {
  const services = [
    {
      title: "Event Photography",
      description: "Capture your special moments with professional quality and artistic vision"
    },
    {
      title: "Portrait Sessions",
      description: "Professional portraits that showcase personality and style"
    },
    {
      title: "Travel Photography",
      description: "Document your journeys with stunning visual storytelling"
    },
    {
      title: "Post-Processing",
      description: "Professional editing and color grading to bring your vision to life"
    }
  ];

  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Header */}
      <section className="border-b border-brand-border py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="text-5xl md:text-6xl font-light text-brand-dark mb-6">
            Services
          </h1>
          <p className="text-lg text-brand-gray">
            Professional photography tailored to your needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="border border-brand-border p-8 hover:border-brand-dark transition-colors"
              >
                <h3 className="text-xl font-medium text-brand-dark mb-3">
                  {service.title}
                </h3>
                <p className="text-brand-gray">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-brand-border py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-light text-brand-dark mb-6">
            Let's create something beautiful together
          </h2>
          <p className="text-brand-gray mb-8">
            Every project is unique. Let's discuss your vision and create a custom package.
          </p>
          <Link to="/contact">
            <Button className="bg-brand-dark text-brand-light hover:bg-brand-dark/90 px-8 py-3">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
