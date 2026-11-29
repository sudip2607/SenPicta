import React from "react";

export default function Services() {
  const services = [
    {
      title: "Event Photography",
      description: "Capture your special moments with professional quality and artistic vision",
      items: ["Weddings", "Parties", "Corporate Events", "Celebrations"]
    },
    {
      title: "Portrait Sessions",
      description: "Professional portraits that showcase your personality and style",
      items: ["Individual Portraits", "Family Sessions", "Professional Headshots", "Group Photography"]
    },
    {
      title: "Travel & Adventure",
      description: "Document your journeys with stunning visual storytelling",
      items: ["Destination Photography", "Travel Guides", "Adventure Shoots", "Landscape Photography"]
    },
    {
      title: "Post-Processing",
      description: "Professional editing and color grading to bring your vision to life",
      items: ["Photo Retouching", "Color Grading", "Album Design", "Print Production"]
    }
  ];

  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Header */}
      <section className="border-b border-brand-accent/20 py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-primary mb-6">
            Services
          </h1>
          <p className="text-lg text-brand-secondary">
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
                className="border border-brand-accent/30 p-8 rounded-sm hover:border-brand-accent/60 hover:bg-brand-secondary/50 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-brand-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-brand-secondary mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="text-brand-secondary text-sm flex items-center">
                      <span className="inline-block w-2 h-2 bg-brand-accent rounded-full mr-3"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="py-16 border-t border-brand-accent/20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl font-bold text-brand-primary mb-4">Custom Packages</h2>
          <p className="text-brand-secondary text-lg mb-8">
            Each project is unique. Let's discuss your specific needs and create a custom package that fits your vision and budget.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-semibold rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-accent/30"
          >
            Get a Quote
          </a>
        </div>
      </section>
    </div>
  );
}
