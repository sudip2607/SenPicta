import React from "react";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-32">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-light text-brand-dark mb-6 leading-tight">
            Capturing Moments
          </h1>
          <p className="text-xl text-brand-gray mb-8 leading-relaxed max-w-2xl mx-auto">
            Professional photography that tells your story. Every moment deserves to be remembered beautifully.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/portfolio">
              <Button className="bg-brand-dark text-brand-light hover:bg-brand-dark/90 px-8 py-6 text-lg flex items-center gap-2">
                View Portfolio
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link to="/contact">
              <Button className="bg-brand-light text-brand-dark border-2 border-brand-dark hover:bg-brand-dark hover:text-brand-light px-8 py-6 text-lg transition-all">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-b border-brand-border py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-4xl font-light text-brand-dark mb-2">1,153+</div>
              <p className="text-brand-gray">Photographs</p>
            </div>
            <div>
              <div className="text-4xl font-light text-brand-dark mb-2">10+</div>
              <p className="text-brand-gray">Years of Experience</p>
            </div>
            <div>
              <div className="text-4xl font-light text-brand-dark mb-2">100%</div>
              <p className="text-brand-gray">Dedicated to Quality</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl font-light text-brand-dark mb-6">Ready to book?</h2>
          <p className="text-lg text-brand-gray mb-8">
            Let's discuss your project and create something amazing together.
          </p>
          <Link to="/contact">
            <Button className="bg-brand-accent text-brand-light hover:bg-brand-accent/90 px-8 py-6 text-lg">
              Contact Me
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
