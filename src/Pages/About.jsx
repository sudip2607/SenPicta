import React from "react";
import { Reveal } from "../components/ScrollFX";

export default function About() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Header */}
      <section className="border-b border-brand-border py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <Reveal>
            <h1 className="text-5xl md:text-6xl font-light text-brand-dark mb-6">About</h1>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-lg text-brand-gray leading-relaxed">
              Hello! I'm a passionate photographer dedicated to capturing authentic moments and telling visual stories.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <Reveal>
              <h2 className="text-3xl font-light text-brand-dark mb-6">My Journey</h2>
              <p className="text-brand-gray leading-relaxed mb-4">
                Photography has been my passion for over a decade. I started with a simple camera and a dream to capture the beauty in everyday moments.
              </p>
              <p className="text-brand-gray leading-relaxed">
                Today, I work with clients to create stunning visual memories that last a lifetime. Each project is approached with dedication and attention to detail.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="aspect-square rounded bg-brand-border"></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="border-t border-brand-border py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <Reveal><h2 className="text-3xl font-light text-brand-dark mb-12">Skills & Expertise</h2></Reveal>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Reveal delay={0}>
              <h3 className="font-medium text-brand-dark mb-3">Photography</h3>
              <p className="text-brand-gray">Portrait, event, landscape, and travel photography</p>
            </Reveal>
            <Reveal delay={150}>
              <h3 className="font-medium text-brand-dark mb-3">Editing & Retouching</h3>
              <p className="text-brand-gray">Professional post-processing and color grading</p>
            </Reveal>
            <Reveal delay={0}>
              <h3 className="font-medium text-brand-dark mb-3">Lighting</h3>
              <p className="text-brand-gray">Natural and studio lighting techniques</p>
            </Reveal>
            <Reveal delay={150}>
              <h3 className="font-medium text-brand-dark mb-3">Composition</h3>
              <p className="text-brand-gray">Visual storytelling through thoughtful framing</p>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
