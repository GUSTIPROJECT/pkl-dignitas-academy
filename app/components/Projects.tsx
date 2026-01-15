"use client";

import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Website Portfolio",
      description: "Modern one-page portfolio website built with Next.js and Tailwind CSS, featuring smooth animations and responsive design.",
      technologies: ["Next.js", "Tailwind CSS", "APIEmailJS"],
      status: "In Progress",
      github: "#",
      demo: "#"
    },
    {
      title: "Website Tiketing CRUD",
      description: "Full-stack ticket booking system with complete CRUD operations, user authentication, and admin dashboard.",
      technologies: ["React", "NestJS","MySQL"],
      status: "in Progress",
      github: "#",
      demo: "#"
    },
    {
      title: "API NestJS",
      description: "RESTful API built with NestJS framework, featuring JWT authentication, database integration, and comprehensive documentation.",
      technologies: ["NestJS", "TypeScript", "PostgreSQL", "JWT"],
      status: "in Progress",
      github: "#",
      demo: "#"
    },
    {
      title: "Final Fullstack Project",
      description: "Comprehensive full-stack application combining frontend and backend technologies with modern development practices.",
      technologies: ["React", "NestJS", "MongoDB", "Docker"],
      status: "In Progress",
      github: "#",
      demo: "#"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-500";
      case "In Progress":
        return "bg-blue-500";
      default:
        return "bg-slate-600";
    }
  };

  return (
    <section id="projects" className="min-h-screen px-6 py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4 text-center"
        >
          My Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-center mb-16 max-w-2xl mx-auto"
        >
         Berikut beberapa proyek yang akan saya kerjakan selama masa <span className="text-indigo-400 hover:text-indigo-300 transition-colors- duration-300">PRAKERIN</span> dan perjalanan belajar saya.
         Setiap proyek mewakili sebuah langkah dalam pertumbuhan saya sebagai programmer fullstack.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>
                <span className={`px-2 py-1 text-xs rounded-full text-white ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>

              <p className="text-slate-300 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-400 mb-2">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-sm text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={project.github}
                  className="flex-1 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-center text-slate-300 hover:text-white transition-colors text-sm font-medium"
                >
                  GitHub
                </a>
                <a
                  href={project.demo}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-center text-white transition-colors text-sm font-medium"
                >
                  Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-slate-400">
            More projects coming soon! Check back for updates on my latest work.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
