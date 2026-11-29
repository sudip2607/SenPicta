import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Camera, Zap, Eye } from "lucide-react";

export default function Home() {
  const styles = [
    { name: "Landscape", icon: "🏔️", description: "Nature's grandeur in golden light" },
    { name: "Portrait", icon: "👤", description: "Stories written in human eyes" },
    { name: "Macro", icon: "🔍", description: "Infinite beauty in the smallest details" },
    { name: "NightScape", icon: "🌌", description: "Dancing with stars and darkness" },
    { name: "Street", icon: "📸", description: "Unscripted moments of life" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pb-32 px-4 md:px-6 overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 mb-6 px-4 py-2 bg-blue-50 rounded-full">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">Welcome to SenPicta</span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-light text-slate-900 mb-6 leading-tight tracking-tight">
            Where Every Moment Becomes<span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent"> A Story</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            Professional photography across five distinct styles. From sprawling landscapes to intimate portraits, macro mysteries to cosmic nightscapes, and the decisive moments of street life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/portfolio" className="inline-flex">
              <button className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300">
                <span>Explore Portfolio</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <Link to="/contact" className="inline-flex">
              <button className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-slate-900 border-2 border-slate-200 rounded-lg font-medium hover:border-slate-300 hover:bg-slate-50 transition-all duration-300">
                <span>Get in Touch</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Photography Styles Showcase */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-6">
              Five Perspectives, Infinite Stories
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Each photography style captures a unique vision of the world around us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {styles.map((style, index) => (
              <Link key={index} to="/portfolio" className="group">
                <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200/50 hover:border-slate-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                    {style.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {style.name}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {style.description}
                  </p>
                  <div className="mt-6 flex items-center text-blue-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    View Collection <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-light text-slate-900 mb-3">1,153</div>
              <p className="text-lg text-slate-600">Photographs Captured</p>
              <div className="mt-4 h-1 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full max-w-xs mx-auto"></div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-light text-slate-900 mb-3">24</div>
              <p className="text-lg text-slate-600">Months of Dedication</p>
              <div className="mt-4 h-1 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full max-w-xs mx-auto"></div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-light text-slate-900 mb-3">∞</div>
              <p className="text-lg text-slate-600">Stories to Tell</p>
              <div className="mt-4 h-1 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full max-w-xs mx-auto"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">Why SenPicta</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              A commitment to artistic excellence and your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-white/40 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Artistic Vision</h3>
              <p className="text-slate-300">
                Every photograph is carefully composed to tell a compelling visual story with intention and emotion.
              </p>
            </div>

            <div className="p-8 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-white/40 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-500 rounded-lg flex items-center justify-center mb-6">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Technical Excellence</h3>
              <p className="text-slate-300">
                Professional-grade equipment combined with years of experience ensures stunning quality in every frame.
              </p>
            </div>

            <div className="p-8 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-white/40 transition-colors">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Creative Passion</h3>
              <p className="text-slate-300">
                A genuine love for photography drives every project, pushing creative boundaries and capturing magic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light text-slate-900 mb-6">
            Ready to Collaborate?
          </h2>
          <p className="text-xl text-slate-600 mb-12">
            Whether you're looking for a portfolio session, event coverage, or licensing opportunities, let's create something extraordinary together.
          </p>
          <Link to="/contact" className="inline-flex">
            <button className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300">
              <span>Start a Conversation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
