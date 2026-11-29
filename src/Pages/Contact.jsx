import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Mail, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("https://formspree.io/f/myewaryw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        setErrorMsg("There was an error sending your message. Please try again.");
      }
    } catch (error) {
      setErrorMsg("There was an error sending your message. Please try again or contact directly.");
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-brand-bg flex items-center justify-center py-20">
        <div className="max-w-md mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-brand-light" />
          </div>
          <h1 className="text-3xl font-light text-brand-dark mb-4">Message Sent!</h1>
          <p className="text-brand-gray mb-8">
            Thank you for reaching out. I'll get back to you within three (3) business days.
          </p>
          <Button
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                name: "",
                email: "",
                phone: "",
                message: ""
              });
            }}
            className="bg-brand-dark text-brand-light hover:bg-brand-dark/90"
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg">
      <section className="py-20 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-light text-brand-dark mb-6">Get in Touch</h1>
            <p className="text-lg text-brand-gray">
              Let's discuss your project and create something amazing together.
            </p>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-brand-light border border-brand-border p-8 md:p-12 rounded mb-12">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <Label htmlFor="name" className="block text-brand-dark font-medium mb-2">Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <Label htmlFor="email" className="block text-brand-dark font-medium mb-2">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-accent"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="mb-6">
              <Label htmlFor="phone" className="block text-brand-dark font-medium mb-2">Phone (Optional)</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-accent"
                placeholder="Your phone number"
              />
            </div>

            <div className="mb-8">
              <Label htmlFor="message" className="block text-brand-dark font-medium mb-2">Message</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                required
                className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-accent"
                placeholder="Tell me about your project..."
                rows={6}
              />
            </div>

            {errorMsg && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded text-red-800 text-sm">
                {errorMsg}
              </div>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-dark text-brand-light hover:bg-brand-dark/90 disabled:opacity-50 py-3 font-medium"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Mail className="w-8 h-8 text-brand-accent mx-auto mb-4" />
              <p className="font-medium text-brand-dark mb-2">Email</p>
              <a href="mailto:sudip@senpicta.com" className="text-brand-gray hover:text-brand-dark transition">
                sudip@senpicta.com
              </a>
            </div>
            <div className="text-center">
              <p className="font-medium text-brand-dark mb-2">Response Time</p>
              <p className="text-brand-gray">Usually within 24 hours</p>
            </div>
            <div className="text-center">
              <p className="font-medium text-brand-dark mb-2">Location</p>
              <p className="text-brand-gray">Maryland, USA</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
