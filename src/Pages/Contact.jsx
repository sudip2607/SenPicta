import React, { useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { Mail, CheckCircle, Phone, MapPin, Coffee, QrCode } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { Reveal } from "../components/ScrollFX";
import { useContact } from "../contexts/contact";
import { useLocation, useNavigate } from "react-router-dom";

export default function Contact() {
  const { theme } = useTheme();
  const contact = useContact();
  const location = useLocation();
  const navigate = useNavigate();
  const photoOffer = location.state?.photoOffer;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const captchaRef = useRef(null);
  const [captchaToken, setCaptchaToken] = useState("");
  const [website, setWebsite] = useState("");
  const [showPayPalQR, setShowPayPalQR] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    if (!captchaToken) {
      setErrorMsg("Please tick the captcha box before sending.");
      setIsSubmitting(false);
      return;
    }

    try {
      const message = photoOffer
        ? `Paid download offer\nPhoto: https://www.senpicta.in${photoOffer.src}\nPhoto name: ${photoOffer.alt}\nOffer: ${photoOffer.currency} ${photoOffer.amount}${formData.message.trim() ? `\n\nAdditional details:\n${formData.message.trim()}` : ""}`
        : formData.message;
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, message, website, captchaToken }),
      });

      if (response.ok) {
        setCaptchaToken("");
        setIsSubmitted(true);
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMsg(data.error || "There was an error sending your message. Please try again.");
        captchaRef.current?.resetCaptcha();
        setCaptchaToken("");
      }
    } catch (error) {
      setErrorMsg("There was an error sending your message. Please try again or contact directly.");
      console.error("Error:", error);
      captchaRef.current?.resetCaptcha();
      setCaptchaToken("");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div
        style={{ backgroundColor: theme.background }}
        className="min-h-screen flex items-center justify-center py-12 md:py-10 md:py-12 transition-colors duration-500"
      >
        <div className="max-w-md mx-auto px-6 text-center">
          <div
            style={{
              backgroundImage: theme.gradientH
            }}
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h1 style={{ color: theme.text }} className="text-3xl font-light mb-4 transition-colors duration-500">
            Message Sent!
          </h1>
          <p style={{ color: theme.textMuted }} className="mb-8 transition-colors duration-500">
            Thank you for reaching out. I'll get back to you within three (3) business days.
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              if (photoOffer) navigate("/contact", { replace: true, state: null });
              setFormData({
                name: "",
                email: "",
                phone: "",
                message: ""
              });
            }}
            style={{
              backgroundImage: theme.gradientH
            }}
            className="inline-flex items-center space-x-2 px-8 py-4 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: theme.background }}
      className="min-h-screen font-sans transition-colors duration-500"
    >
      <section className="py-12 md:py-10 md:py-12 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <Reveal>
              <h1 style={{ backgroundImage: theme.gradientH }} className="text-5xl md:text-7xl font-light mb-6 pb-2 bg-clip-text text-transparent">
                {photoOffer ? "Send Your Offer" : "Get in Touch"}
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p style={{ color: theme.textMuted }} className="text-lg transition-colors duration-500">
                {photoOffer ? "Share your contact details and I’ll review your offer personally." : "Let's discuss your project and create something amazing together."}
              </p>
            </Reveal>
          </div>

          {/* Contact Form */}
          <Reveal delay={200}>
          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: theme.light,
              borderColor: theme.border
            }}
            className="border p-8 md:p-12 rounded-xl mb-6 md:mb-8 transition-colors duration-500"
          >
            {photoOffer && (
              <div style={{ backgroundColor: theme.background, borderColor: theme.border }} className="border rounded-xl p-4 mb-6">
                <p style={{ color: theme.primary }} className="text-xs font-semibold uppercase tracking-widest mb-2">Paid download request</p>
                <p style={{ color: theme.text }} className="font-medium break-words">{photoOffer.alt}</p>
                <p style={{ color: theme.textMuted }} className="text-sm mt-1">Your offer: {photoOffer.currency} {photoOffer.amount}</p>
                <p style={{ color: theme.textMuted }} className="text-sm mt-2">No payment is taken now. I’ll contact you after reviewing your request.</p>
              </div>
            )}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label style={{ color: theme.text }} className="block font-medium mb-2 transition-colors duration-500">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                  style={{
                    borderColor: theme.border,
                    color: theme.text,
                    backgroundColor: theme.background
                  }}
                  className="w-full px-4 py-2 border rounded focus:outline-none transition-colors duration-500"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label style={{ color: theme.text }} className="block font-medium mb-2 transition-colors duration-500">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  style={{
                    borderColor: theme.border,
                    color: theme.text,
                    backgroundColor: theme.background
                  }}
                  className="w-full px-4 py-2 border rounded focus:outline-none transition-colors duration-500"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="mb-6">
              <label style={{ color: theme.text }} className="block font-medium mb-2 transition-colors duration-500">
                Phone (Optional)
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                style={{
                  borderColor: theme.border,
                  color: theme.text,
                  backgroundColor: theme.background
                }}
                className="w-full px-4 py-2 border rounded focus:outline-none transition-colors duration-500"
                placeholder="Your phone number"
              />
            </div>

            <div className="mb-8">
              <label style={{ color: theme.text }} className="block font-medium mb-2 transition-colors duration-500">
                {photoOffer ? "Additional details (Optional)" : "Message"}
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                required={!photoOffer}
                style={{
                  borderColor: theme.border,
                  color: theme.text,
                  backgroundColor: theme.background
                }}
                className="w-full px-4 py-2 border rounded focus:outline-none transition-colors duration-500"
                placeholder={photoOffer ? "Tell me about your intended print or use..." : "Tell me about your project..."}
                rows={6}
              />
            </div>

            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] w-px h-px opacity-0"
            />

            <div className="mb-6 flex justify-center">
              <HCaptcha
                ref={captchaRef}
                sitekey={import.meta.env.VITE_HCAPTCHA_SITE_KEY || "7038b8b2-ad82-43ac-b780-6ee0ceeeb244"}
                onVerify={setCaptchaToken}
                onExpire={() => setCaptchaToken("")}
              />
            </div>

            {errorMsg && (
              <div
                style={{
                  backgroundColor: `${theme.primary}11`,
                  borderColor: theme.primary,
                  color: theme.primary
                }}
                className="mb-6 p-4 border rounded text-sm transition-colors duration-500"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                backgroundImage: theme.gradientH,
                opacity: isSubmitting ? 0.6 : 1
              }}
              className="w-full text-white hover:shadow-lg disabled:opacity-50 py-3 font-medium rounded-lg transition-all duration-300 cursor-pointer"
            >
              {isSubmitting ? "Sending..." : photoOffer ? "Send Offer" : "Send Message"}
            </button>
          </form>
          </Reveal>

          {/* Contact Info + PayPal QR */}
          <div className="grid md:grid-cols-4 gap-8 mb-6 md:mb-8">
            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="border p-6 rounded-xl text-center transition-colors duration-500"
            >
              <div
                style={{
                  color: theme.primary,
                  backgroundColor: `${theme.primary}11`
                }}
                className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 transition-colors duration-500"
              >
                <Mail className="w-6 h-6" />
              </div>
              <p style={{ color: theme.text }} className="font-medium mb-2 transition-colors duration-500">
                Email
              </p>
              <a
                href="mailto:sudip@senpicta.in"
                style={{ color: theme.textMuted }}
                className="hover:opacity-70 transition-opacity text-sm md:text-base break-all"
              >
                sudip@senpicta.in
              </a>
            </div>

            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="border p-6 rounded-xl text-center transition-colors duration-500"
            >
              <div
                style={{
                  color: theme.primary,
                  backgroundColor: `${theme.primary}11`
                }}
                className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 transition-colors duration-500"
              >
                <Phone className="w-6 h-6" />
              </div>
              <p style={{ color: theme.text }} className="font-medium mb-2 transition-colors duration-500">
                Phone
              </p>
              <a
                href={contact.phoneHref}
                style={{ color: theme.textMuted }}
                className="hover:opacity-70 transition-opacity"
              >
                {contact.phone}
              </a>
            </div>

            <div
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="border p-6 rounded-xl text-center transition-colors duration-500"
            >
              <div
                style={{
                  color: theme.primary,
                  backgroundColor: `${theme.primary}11`
                }}
                className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 transition-colors duration-500"
              >
                <MapPin className="w-6 h-6" />
              </div>
              <p style={{ color: theme.text }} className="font-medium mb-2 transition-colors duration-500">
                Location
              </p>
              <p style={{ color: theme.textMuted }} className="transition-colors duration-500">
                {contact.location}
              </p>
            </div>

            <button
              onClick={() => setShowPayPalQR(!showPayPalQR)}
              style={{
                backgroundColor: theme.light,
                borderColor: theme.border
              }}
              className="border p-6 rounded-xl text-center hover:shadow-lg transition-all duration-300"
            >
              <div
                style={{
                  color: theme.primary,
                  backgroundColor: `${theme.primary}11`
                }}
                className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 transition-colors duration-500"
              >
                <Coffee className="w-6 h-6" />
              </div>
              <p style={{ color: theme.text }} className="font-medium mb-2 transition-colors duration-500">
                Buy Me Coffee
              </p>
              <p style={{ color: theme.textMuted }} className="text-sm transition-colors duration-500">
                Show appreciation
              </p>
            </button>
          </div>

          {/* PayPal QR Code Modal */}
          {showPayPalQR && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="paypal-heading"
                style={{
                  backgroundColor: theme.background,
                  borderColor: theme.border
                }}
                className="relative bg-white rounded-2xl border p-6 max-w-sm w-full max-h-full overflow-y-auto text-center transition-colors duration-500"
              >
                <button
                  onClick={() => setShowPayPalQR(false)}
                  aria-label="Close PayPal QR code"
                  style={{ color: theme.textMuted }}
                  className="absolute top-4 right-4 text-2xl hover:opacity-70 transition-opacity"
                >
                  ×
                </button>

                <div
                  style={{
                    color: theme.primary,
                    backgroundColor: `${theme.primary}11`
                  }}
                  className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-6 transition-colors duration-500"
                >
                  <QrCode className="w-6 h-6" />
                </div>

                <h3 id="paypal-heading" style={{ color: theme.text }} className="text-2xl font-semibold mb-4 transition-colors duration-500">
                  Buy Me a Coffee ☕
                </h3>

                <p style={{ color: theme.textMuted }} className="mb-6 transition-colors duration-500">
                  Support my photography work. Any amount is appreciated!
                </p>

                <img
                  src="/paypal-qr.png"
                  alt="PayPal QR code to support SenPicta"
                  className="w-full max-w-[240px] mx-auto rounded-lg mb-6"
                />
                <p style={{ color: theme.textMuted }} className="text-sm mb-6">
                  Scan this code with PayPal.
                </p>

                <button
                  onClick={() => setShowPayPalQR(false)}
                  style={{
                    backgroundColor: theme.light,
                    borderColor: theme.border,
                    color: theme.text
                  }}
                  className="w-full border px-6 py-3 rounded-lg font-medium hover:opacity-70 transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
