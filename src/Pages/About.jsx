import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Header */}
      <section className="border-b border-brand-accent/20 py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-primary mb-6">
            About SenPicta
          </h1>
          <p className="text-lg text-brand-secondary leading-relaxed">
            Capturing moments that tell stories. Every photograph is a window into emotion, light, and time.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-brand-primary mb-6">The Journey</h2>
              <p className="text-brand-secondary text-lg leading-relaxed mb-4">
                Photography isn't just about capturing what the eye sees. It's about preserving feelings, moments, and memories that matter most.
              </p>
              <p className="text-brand-secondary text-lg leading-relaxed mb-4">
                Each image in this collection represents a moment in time—celebrations, travels, quiet reflections, and everything in between.
              </p>
              <p className="text-brand-secondary text-lg leading-relaxed">
                Through the lens, I explore light, composition, and the beauty found in everyday moments.
              </p>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-sm bg-gradient-to-br from-brand-accent/20 to-brand-accent/5 border border-brand-accent/30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 border-t border-brand-accent/20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-brand-primary mb-12">Photography Expertise</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Composition",
                description: "Thoughtful framing and visual hierarchy in every shot"
              },
              {
                title: "Lighting",
                description: "Mastering natural and artificial light conditions"
              },
              {
                title: "Post-Processing",
                description: "Careful editing to enhance mood and clarity"
              }
            ].map((skill, i) => (
              <div key={i} className="border border-brand-accent/30 p-6 rounded-sm hover:border-brand-accent/60 transition-colors">
                <h3 className="text-xl font-semibold text-brand-primary mb-3">
                  {skill.title}
                </h3>
                <p className="text-brand-secondary">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 border-t border-brand-accent/20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold text-brand-primary mb-6">Get in Touch</h2>
          <p className="text-brand-secondary text-lg mb-8 max-w-2xl mx-auto">
            Interested in a shoot or collaboration? Let's create something beautiful together.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-brand-accent hover:bg-brand-accent-light text-brand-dark font-semibold rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-accent/30"
          >
            Contact Me
          </a>
        </div>
      </section>
    </div>
  );
}
