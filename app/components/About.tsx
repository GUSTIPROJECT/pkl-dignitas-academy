"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="min-h-screen px-6 py-24 bg-black">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-slate-400 text-lg leading-relaxed">
              <span className="text-4xl text-white font-semibold hover:text-blue-400 transition-colors duration-300">Hai! Saya <span className="text-blue-400 hover:text-blue-300 transition-colors duration-300">Gusti Pratama Adni</span>, seorang Siswa yang bersemangat Untuk Mengejar Masa Depan</span>
               dan saat ini sedang menempuh studi di bidang Pengembangan perangkat Lunak dan Gim (<span className="text-purple-400 hover:text-purple-300 transition-colors duration-300">PPLG</span>) di <span className="text-green-400 hover:text-green-300 transition-colors duration-300">SMK Negeri 1 Kota Bekasi</span>, sekarang saya sedang
              menjalani <span className="text-orange-400 hover:text-orange-300 transition-colors duration-300">PKL</span> di <span className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">Dignitas Academy</span> di bidang Pemrograman IT.
            </p>

            <p className="text-slate-400 text-lg leading-relaxed">
              Perjalanan saya dimulai ketika saya tertarik terhadap <span className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300">teknologi</span> maka saya cari tahu tentang pengembangan <span className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300">teknologi</span> yang berkembang saat ini dan ini menjadi tekad
              untuk terus berkontribusi dalam kemajuan <span className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300">teknologi</span>.
              Saya melihat masa depan akan sangat berfokus pada <span className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300">teknologi</span> khususnya <span className="text-teal-400 hover:text-teal-300 transition-colors duration-300">digital</span>,
              sehingga saya memilih jalur <span className="text-purple-400 hover:text-purple-300 transition-colors duration-300">pengembangan perangkat lunak</span>
              sebagai cara untuk membangun solusi modern yang kreatif dan fungsional.
            </p>

            <p className="text-slate-400 text-lg leading-relaxed">
              Selama masa <span className="text-orange-400 hover:text-orange-300 transition-colors duration-300">prakerin (PKL)</span> saya fokus pada penguasaan <span className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300">teknologi web modern</span>,
              membangun proyek dunia nyata, dan berkontribusi pada pengalaman <span className="text-teal-400 hover:text-teal-300 transition-colors duration-300">digital</span> yang bermakna.
              Saya selalu bersemangat dan berusaha untuk mempelajari <span className="text-red-400 hover:text-red-300 transition-colors duration-300">teknologi baru</span> dan melihat peluang yang nyata dan menantang.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-400 mb-4">CURRENT FOCUS</h3>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Fullstack Web Development PORTOFOLIO
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  CRUD Application dengan NEXT.JS and TailwindCSS
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  API Development & Integration NEST.JS
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                 FINAL PROJECT
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-400 mb-4">Education</h3>
              <div className="text-slate-300">
                <p className="font-medium">SMK Negeri 1 BEKASI</p>
                <p className="text-sm text-slate-400">PPLG (Pengembangan Perangkat Lunak dan Gim)</p>
                <p className="text-sm text-slate-400">2026 - Sekarang</p>
              </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-400 mb-4">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {["Web Development", "UI/UX Design", "Open Source", "Tech Innovation", "Problem Solving","Editing","Photography","Political","App Development","Become a CEO"].map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-sm text-blue-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
