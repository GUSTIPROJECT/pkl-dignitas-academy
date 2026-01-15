"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    PESAN: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({ name: "", email: "", PESAN: "" });
  };

  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: "gusti.pratama.adni@example.com",
      href: "mailto:gusti.pratama.adni@example.com"
    },
    {
      icon: "📱",
      label: "Phone",
      value: "+62 812-3456-7890",
      href: "tel:+6281234567890"
    },
    {
      icon: "📍",
      label: "Location",
      value: "BEKASI, Jawa Barat, Indonesia",
      href: "#"
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "Gusti Pratama Adni",
      href: "https://linkedin.com/in/gusti-pratama-adni"
    }
  ];

  return (
    <section id="contact" className="min-h-screen px-6 py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4 text-center"
        >
          HUBUNGI SAYA
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-center mb-16 max-w-2xl mx-auto"
        >
          Saya selalu terbuka untuk mendiskusikan peluang baru, proyek menarik,
          atau sekadar mengobrol tentang teknologi dan hal lain. Jangan ragu untuk menghubungi saya!
          <span className="text-center"> saya juga butuhhh lokerrr magang</span>
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8"
          >
            <h3 className="text-2xl font-semibold text-blue-400 mb-6">Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.PESAN}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                  placeholder="Tell me about your project or just say hello..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-lg font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-blue-500/25 transform hover:scale-[1.02]"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold text-blue-400 mb-6">Contact Information</h3>
              <p className="text-slate-300 mb-8">
                Jangan ragu untuk menghubungi saya melalui salah satu saluran berikut.
                Saya selalu senang terhubung dan mendiskusikan peluang yang ada.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center p-4 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-lg hover:border-blue-500/50 transition-colors group"
                >
                  <span className="text-2xl mr-4 group-hover:scale-110 transition-transform">
                    {info.icon}
                  </span>
                  <div>
                    <p className="text-sm text-slate-400">{info.label}</p>
                    <p className="text-slate-300 group-hover:text-blue-300 transition-colors">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6"
            >
              <h4 className="text-lg font-semibold text-blue-400 mb-3">Quick Response</h4>
              <p className="text-slate-300 text-sm">
               Saya biasanya membalas pesan dalam waktu 24 jam. Untuk pertanyaan mendesak,silakan hubungi melalui telepon atau terhubung di LinkedIn untuk komunikasi yang lebih cepat.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
