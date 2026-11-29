import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "./utils";
import { Camera, Menu, X, Instagram, Mail, Phone, Facebook, ArrowUpRight } from "lucide-react";
import { Button } from "./components/ui/button";
import ThemeSwitcher from "./components/ThemeSwitcher";
import { useTheme } from "./contexts/ThemeContext";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { theme } = useTheme();

  const navigationItems = [
    { name: "Home", path: createPageUrl("Home") },
    { name: "Portfolio", path: createPageUrl("Portfolio") },
    { name: "About", path: createPageUrl("About") },
    { name: "Services", path: createPageUrl("Services") },
    { name: "Contact", path: createPageUrl("Contact") }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div
      style={{ backgroundColor: theme.background }}
      className="min-h-screen font-sans transition-colors duration-500"
    >
      {/* Modern Header Navigation */}
      <nav
        style={{
          borderBottomColor: theme.border,
          backgroundColor: `${theme.light}cc`
        }}
        className="fixed top-0 w-full z-50 backdrop-blur-xl border-b shadow-sm transition-colors duration-500"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
          <div className="flex justify-between items-center">
            {/* Logo with Gradient */}
            <Link to={createPageUrl("Home")} className="flex items-center space-x-3 group hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 hover:scale-110 transition-transform relative">
                <svg
                  viewBox="0 0 40 40"
                  className="w-10 h-10 absolute inset-0"
                  style={{
                    background: theme.gradientCSS,
                    WebkitBackgroundClip: 'padding-box',
                    backgroundClip: 'padding-box',
                    borderRadius: '4px'
                  }}
                >
                  <defs>
                    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={theme.primary} />
                      <stop offset="100%" stopColor={theme.secondary} />
                    </linearGradient>
                  </defs>
                  <rect width="40" height="40" fill="url(#logoGradient)" />
                </svg>
                <img
                  src="/senpicta-logo.png"
                  alt="SenPicta Logo"
                  className="w-10 h-10 object-contain relative z-10"
                  style={{
                    mixBlendMode: 'screen',
                    filter: 'drop-shadow(0 0 2px rgba(0, 0, 0, 0.3))'
                  }}
                />
              </div>
              <span style={{ color: theme.text }} className="font-light text-lg tracking-tight transition-colors duration-500">
                SenPicta
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  style={{
                    color: isActive(item.path) ? theme.primary : theme.textMuted
                  }}
                  className="px-4 py-2 text-sm font-medium transition-all duration-300 relative group"
                >
                  {item.name}
                  <span
                    style={{
                      backgroundImage: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`
                    }}
                    className={`absolute bottom-0 left-0 w-full h-0.5 transform transition-transform duration-300 ${
                      isActive(item.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* Social Links & Theme Switcher */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <a
                  href="https://www.instagram.com/senpicta.visuals/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: theme.textMuted }}
                  className="hover:opacity-70 transition-opacity"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/ctrl.o"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: theme.textMuted }}
                  className="hover:opacity-70 transition-opacity"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="mailto:sudip2607@icloud.com"
                  style={{ color: theme.textMuted }}
                  className="hover:opacity-70 transition-opacity"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              <div style={{ backgroundColor: theme.border }} className="w-px h-6"></div>
              <ThemeSwitcher />
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              style={{ color: theme.text }}
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            style={{
              backgroundColor: theme.light,
              borderTopColor: theme.border
            }}
            className="md:hidden border-t transition-colors duration-500"
          >
            <div className="px-4 py-6 space-y-3">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    color: isActive(item.path) ? theme.primary : theme.textMuted
                  }}
                  className="block px-4 py-2 font-medium transition-colors duration-300"
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4" style={{ borderTopColor: theme.border }} className="pt-4 border-t">
                <ThemeSwitcher />
                <div className="flex space-x-4 mt-4">
                  <a href="https://www.instagram.com/senpicta.visuals/" target="_blank" rel="noopener noreferrer" style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="https://www.facebook.com/ctrl.o" target="_blank" rel="noopener noreferrer" style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a href="mailto:sudip2607@icloud.com" style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                    <Mail className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main
        style={{ backgroundColor: theme.background }}
        className="pt-16 min-h-screen transition-colors duration-500"
      >
        {children}
      </main>

      {/* Modern Footer with Storytelling */}
      <footer
        style={{
          backgroundColor: theme.light,
          borderTopColor: theme.border
        }}
        className="border-t py-16 md:py-24 mt-20 transition-colors duration-500"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Footer Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand Story */}
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 relative">
                  <svg
                    viewBox="0 0 40 40"
                    className="w-10 h-10 absolute inset-0"
                    style={{
                      background: theme.gradientCSS,
                      WebkitBackgroundClip: 'padding-box',
                      backgroundClip: 'padding-box',
                      borderRadius: '4px'
                    }}
                  >
                    <defs>
                      <linearGradient id="footerLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={theme.primary} />
                        <stop offset="100%" stopColor={theme.secondary} />
                      </linearGradient>
                    </defs>
                    <rect width="40" height="40" fill="url(#footerLogoGradient)" />
                  </svg>
                  <img
                    src="/senpicta-logo.png"
                    alt="SenPicta Logo"
                    className="w-10 h-10 object-contain relative z-10"
                    style={{
                      mixBlendMode: 'screen',
                      filter: 'drop-shadow(0 0 2px rgba(0, 0, 0, 0.2))'
                    }}
                  />
                </div>
                <span style={{ color: theme.text }} className="font-light text-lg tracking-tight">
                  SenPicta
                </span>
              </div>
              <p style={{ color: theme.textMuted }} className="text-sm leading-relaxed">
                Capturing the essence of moments through the lens of storytelling.
              </p>
            </div>

            {/* Photography Styles */}
            <div>
              <h3 style={{ color: theme.text }} className="text-sm font-semibold mb-6 uppercase tracking-wider">
                Our Styles
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to={createPageUrl("Portfolio")} style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                    Landscape
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("Portfolio")} style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                    Portrait
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("Portfolio")} style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                    Macro
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("Portfolio")} style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                    NightScape
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("Portfolio")} style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                    Street
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 style={{ color: theme.text }} className="text-sm font-semibold mb-6 uppercase tracking-wider">
                Navigate
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to={createPageUrl("Home")} style={{ color: theme.textMuted }} className="inline-flex items-center group hover:opacity-70 transition-opacity">
                    Home
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("About")} style={{ color: theme.textMuted }} className="inline-flex items-center group hover:opacity-70 transition-opacity">
                    About
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("Services")} style={{ color: theme.textMuted }} className="inline-flex items-center group hover:opacity-70 transition-opacity">
                    Services
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link to={createPageUrl("Contact")} style={{ color: theme.textMuted }} className="inline-flex items-center group hover:opacity-70 transition-opacity">
                    Contact
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 style={{ color: theme.text }} className="text-sm font-semibold mb-6 uppercase tracking-wider">
                Connect
              </h3>
              <div className="flex flex-col space-y-3 text-sm">
                <a href="https://www.instagram.com/senpicta.visuals/" target="_blank" rel="noopener noreferrer" style={{ color: theme.textMuted }} className="inline-flex items-center group hover:opacity-70 transition-opacity">
                  Instagram
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a href="mailto:sudip2607@icloud.com" style={{ color: theme.textMuted }} className="inline-flex items-center group hover:opacity-70 transition-opacity">
                  Email
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a href="tel:+17322733347" style={{ color: theme.textMuted }} className="inline-flex items-center group hover:opacity-70 transition-opacity">
                  Call
                  <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </div>

          {/* Footer Divider */}
          <div style={{ borderTopColor: theme.border }} className="border-t pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p style={{ color: theme.textMuted }} className="text-sm">
                © 2025 SenPicta. Handcrafted with passion and pixels.
              </p>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <a href="https://www.instagram.com/senpicta.visuals/" target="_blank" rel="noopener noreferrer" style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://www.facebook.com/ctrl.o" target="_blank" rel="noopener noreferrer" style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="mailto:sudip2607@icloud.com" style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
                  <Mail className="w-4 h-4" />
                </a>
                <a href="tel:+17322733347" style={{ color: theme.textMuted }} className="hover:opacity-70 transition-opacity">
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