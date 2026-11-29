import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "./utils";
import { Camera, Menu, X, Instagram, Mail, Phone, Facebook, ArrowUpRight } from "lucide-react";
import { Button } from "./components/ui/button";

const logoSrc = "/logo.png";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navigationItems = [
    { name: "Home", path: createPageUrl("Home") },
    { name: "Portfolio", path: createPageUrl("Portfolio") },
    { name: "About", path: createPageUrl("About") },
    { name: "Services", path: createPageUrl("Services") },
    { name: "Contact", path: createPageUrl("Contact") }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900 font-sans">
      {/* Modern Header Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <span className="font-light text-lg tracking-tight text-slate-900">SenPicta</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 relative group ${
                    isActive(item.path)
                      ? "text-blue-600"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.name}
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-teal-500 transform transition-transform duration-300 ${
                    isActive(item.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`} />
                </Link>
              ))}
            </div>

            {/* Social Links */}
            <div className="hidden md:flex items-center space-x-3">
              <a
                href="https://www.instagram.com/senpicta.visuals/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/ctrl.o"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a href="mailto:sudip2607@icloud.com" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-slate-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <div className="px-4 py-6 space-y-3">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 font-medium transition-colors ${
                    isActive(item.path) ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-slate-200 flex space-x-4">
                <a href="https://www.instagram.com/senpicta.visuals/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://www.facebook.com/ctrl.o" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="mailto:sudip2607@icloud.com" className="text-slate-400 hover:text-blue-600 transition-colors">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-screen">
        {children}
      </main>

      {/* Modern Footer with Storytelling */}
      <footer className="bg-gradient-to-b from-white to-slate-50 border-t border-slate-200/50 py-16 md:py-24 mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Footer Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand Story */}
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <Camera className="w-6 h-6 text-white" />
                </div>
                <span className="font-light text-lg tracking-tight text-slate-900">SenPicta</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Capturing the essence of moments through the lens of storytelling.
              </p>
            </div>

            {/* Photography Styles */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-6 uppercase tracking-wider">Our Styles</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to={createPageUrl("Portfolio")} className="text-slate-600 hover:text-blue-600 transition-colors">Landscape</Link></li>
                <li><Link to={createPageUrl("Portfolio")} className="text-slate-600 hover:text-blue-600 transition-colors">Portrait</Link></li>
                <li><Link to={createPageUrl("Portfolio")} className="text-slate-600 hover:text-blue-600 transition-colors">Macro</Link></li>
                <li><Link to={createPageUrl("Portfolio")} className="text-slate-600 hover:text-blue-600 transition-colors">NightScape</Link></li>
                <li><Link to={createPageUrl("Portfolio")} className="text-slate-600 hover:text-blue-600 transition-colors">Street</Link></li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-6 uppercase tracking-wider">Navigate</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to={createPageUrl("Home")} className="text-slate-600 hover:text-blue-600 transition-colors inline-flex items-center group">Home <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                <li><Link to={createPageUrl("About")} className="text-slate-600 hover:text-blue-600 transition-colors inline-flex items-center group">About <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                <li><Link to={createPageUrl("Services")} className="text-slate-600 hover:text-blue-600 transition-colors inline-flex items-center group">Services <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
                <li><Link to={createPageUrl("Contact")} className="text-slate-600 hover:text-blue-600 transition-colors inline-flex items-center group">Contact <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-6 uppercase tracking-wider">Connect</h3>
              <div className="flex flex-col space-y-3 text-sm">
                <a href="https://www.instagram.com/senpicta.visuals/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-blue-600 transition-colors inline-flex items-center group">
                  Instagram <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a href="mailto:sudip2607@icloud.com" className="text-slate-600 hover:text-blue-600 transition-colors inline-flex items-center group">
                  Email <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a href="tel:+17322733347" className="text-slate-600 hover:text-blue-600 transition-colors inline-flex items-center group">
                  Call <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </div>

          {/* Footer Divider */}
          <div className="border-t border-slate-200/50 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-slate-500 text-sm">
                © 2025 SenPicta. Handcrafted with passion and pixels.
              </p>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <a href="https://www.instagram.com/senpicta.visuals/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://www.facebook.com/ctrl.o" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="mailto:sudip2607@icloud.com" className="text-slate-400 hover:text-blue-600 transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
                <a href="tel:+17322733347" className="text-slate-400 hover:text-blue-600 transition-colors">
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}