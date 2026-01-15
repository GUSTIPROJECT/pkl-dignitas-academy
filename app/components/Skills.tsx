"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "HTML", status: "Mastered" },
  { name: "CSS", status: "Learning" },
  { name: "JavaScript", status: "Learning" },
  { name: "React", status: "Learning" },
  { name: "Next.js", status: "Learning" },
  { name: "Tailwind CSS", status: "Learning" },
  { name: "TypeScript", status: "Learning" },
  { name: "NestJS", status: "Learning" },
  { name: "MySQL", status: "Learning" },
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen px-6 py-24 bg-black">
      <div className="max-w-5xl mx-auto">
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Skills & Expertise
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-blue-500/50 transition-all"
            >
              <div className="flex justify-between mb-3">
                <h3 className="text-lg font-semibold text-blue-400">
                  {skill.name}
                </h3>
                <span className={`text-sm ${skill.status === 'Mastered' ? 'text-blue-400' : 'text-yellow-400'}`}>
                  {skill.status}
                </span>
              </div>

              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.status === 'Mastered' ? '100%' : '50%' }}
                  transition={{ duration: 1 }}
                  className={`h-full rounded-full ${skill.status === 'Mastered' ? 'bg-gradient-to-r from-green-500 to-blue-400' : 'bg-gradient-to-r from-red-500 via-yellow-400 to-green-300'}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
