"use client";

import { motion } from "framer-motion";

export default function PKL() {
  const pklExperiences = [
    {
      period: "Januari 2025 - Juni 2025",
      title: "PKL di Dignitas Academy",
      description: "Praktik Kerja Lapangan sebagai Fullstack Developer dengan fokus pada pengembangan aplikasi web menggunakan teknologi modern.",
      achievements: [
        "Mengembangkan aplikasi web dengan Next.js dan Tailwind CSS",
        "Membuat API menggunakan NestJS",
        "Implementasi database dan CRUD operations",
        "Kolaborasi dalam tim development",
        "Membuat website event Pramuka sejawabarat"
      ]
    },
    {
      period: "januari 2026 - Juni 2024",
      title: "Persiapan PKL",
      description: "Persiapan intensif untuk program PKL dengan fokus pada pengembangan skill teknis dan soft skills.",
      achievements: [
        "Belajar React dan Next.js secara mendalam",
        "Menguasai Tailwind CSS untuk styling",
        "Praktik pengembangan API dengan NestJS",
        "Meningkatkan kemampuan problem-solving"
      ]
    }
  ];

  return (
    <section id="pkl" className="min-h-screen px-6 py-24 bg-black">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-16 text-center"
        >
          Pengalaman PKL
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-slate-600"></div>

          {pklExperiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative mb-12 ml-20"
            >
              {/* Timeline dot */}
              <div className="absolute -left-16 top-6 w-4 h-4 bg-blue-500 rounded-full border-4 border-black"></div>

              <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-blue-500/50 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-xl font-semibold text-blue-400">{experience.title}</h3>
                  <span className="text-sm text-slate-400 mt-2 md:mt-0">{experience.period}</span>
                </div>

                <p className="text-slate-300 mb-4">{experience.description}</p>

                <div>
                  <h4 className="text-sm font-medium text-slate-400 mb-2">Pencapaian:</h4>
                  <ul className="space-y-1">
                    {experience.achievements.map((achievement, i) => (
                      <li key={i} className="text-sm text-slate-300 flex items-center">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
