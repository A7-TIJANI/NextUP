import { motion } from "motion/react";
import { Mail, MapPin, Send, Instagram } from "lucide-react";
import { useState } from "react";
import { SEO } from "../components/SEO";
import { TrianglePattern } from "../components/TrianglePattern";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="w-full">
      <SEO
        title="Contact Us - Get in Touch | NextUp"
        description="Have questions about our courses or services? Contact NextUp today. We're here to help you advance your career."
        keywords="contact nextup, course inquiry, get in touch, support"
      />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#155079] to-[#1a6a9c] relative overflow-hidden">
        <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
              Get in Touch
            </h1>
            <p className="text-xl text-white/90">
              Have questions about our courses or services? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <TrianglePattern color="#155079" opacity={0.03} density="light" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#155079] mb-6 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                    Contact Information
                  </h2>
                  <p className="text-neutral-600 mb-8">
                    Reach out to us through any of these channels, and we'll get back to you as soon as possible.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#155079] text-white rounded-lg">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="font-medium text-neutral-900 mb-1 uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                        Email
                      </h3>
                      <a
                        href="mailto:upnext29@gmail.com"
                        className="text-neutral-600 hover:text-[#32a3a7] transition-colors"
                      >
                        upnext29@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#155079] text-white rounded-lg">
                      <Instagram size={24} />
                    </div>
                    <div>
                      <h3 className="font-medium text-neutral-900 mb-1 uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                        Instagram
                      </h3>
                      <a
                        href="https://instagram.com/up_next_platform"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-600 hover:text-[#32a3a7] transition-colors"
                      >
                        @up_next_platform
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#155079] text-white rounded-lg">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-medium text-neutral-900 mb-1 uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                        Office
                      </h3>
                      <p className="text-neutral-600">
                        Available Online
                        <br />
                        Worldwide Service
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-neutral-200">
                  <h3 className="font-medium text-neutral-900 mb-3 uppercase tracking-wide" style={{ fontFamily: "'Bebas Neue', cursive" }}>
                    Office Hours
                  </h3>
                  <div className="space-y-2 text-sm text-neutral-600">
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday: 10:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-[#32a3a7] to-[#2a8b8f] p-8 lg:p-12 rounded-2xl shadow-xl relative overflow-hidden"
              >
                <TrianglePattern color="#ffffff" opacity={0.05} density="light" />
                
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 relative z-10"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[#dae794] text-[#155079] rounded-full mb-4">
                      <Send size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
                      Message Sent!
                    </h3>
                    <p className="text-white/90">
                      Thank you for contacting us. We'll get back to you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-white mb-2 uppercase tracking-wide"
                          style={{ fontFamily: "'Bebas Neue', cursive" }}
                        >
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border-2 border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#dae794] transition-shadow"
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-white mb-2 uppercase tracking-wide"
                          style={{ fontFamily: "'Bebas Neue', cursive" }}
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border-2 border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#dae794] transition-shadow"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-white mb-2 uppercase tracking-wide"
                          style={{ fontFamily: "'Bebas Neue', cursive" }}
                        >
                          Phone
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border-2 border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#dae794] transition-shadow"
                          placeholder="+1 (234) 567-890"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-sm font-medium text-white mb-2 uppercase tracking-wide"
                          style={{ fontFamily: "'Bebas Neue', cursive" }}
                        >
                          Subject *
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border-2 border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#dae794] transition-shadow"
                        >
                          <option value="">Select a topic</option>
                          <option value="courses">Course Inquiry</option>
                          <option value="services">Marketing Services</option>
                          <option value="partnership">Partnership</option>
                          <option value="general">General Question</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-white mb-2 uppercase tracking-wide"
                        style={{ fontFamily: "'Bebas Neue', cursive" }}
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-white border-2 border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#dae794] transition-shadow resize-none"
                        placeholder="Tell us about your inquiry..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-4 bg-[#155079] text-white rounded-lg hover:bg-[#0f3d5c] transition-colors flex items-center justify-center gap-2 uppercase tracking-wide"
                      style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.1rem' }}
                    >
                      Send Message
                      <Send size={20} />
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}