"use client";

import { motion } from "framer-motion";
import { ExternalLink, Bot, PlayCircle } from "lucide-react";

export default function ProjectsGrid() {
  const projects = [
    {
      title: "Ceylon ICT Online Platform",
      category: "Engineering",
      description: "A comprehensive learning management system built for over 10,000+ students across Sri Lanka to access video lectures and coursework.",
      techStack: ["React", "Node.js", "Firebase", "Tailwind CSS"],
      link: "#",
      icon: <ExternalLink className="w-5 h-5" />
    },
    {
      title: "CeylonICT Youtube Channel",
      category: "Content Creation",
      description: "Educational channel with thousands of subscribers, dedicated to simplifying ICT concepts for ordinary level students.",
      techStack: ["Premiere Pro", "OBS Studio", "Educational Content"],
      link: "https://www.youtube.com/@CeylonICTOfficial",
      icon: <PlayCircle className="w-5 h-5 text-red-500" />
    },
    {
      title: "Exam Preparation Bot",
      category: "Engineering",
      description: "An automated WhatsApp bot that generates personalized study schedules and sends daily practice questions for O/L students.",
      techStack: ["Python", "WhatsApp API", "OpenAI"],
      link: "#",
      icon: <Bot className="w-5 h-5" />
    },
    {
      title: "Tech Workshops Series",
      category: "Mentorship",
      description: "A series of physical and online workshops conducted island-wide focusing on modern software development trends.",
      techStack: ["Public Speaking", "Event Management", "Networking"],
      link: "#",
      icon: <ExternalLink className="w-5 h-5" />
    }
  ];

  return (
    <section id="projects" className="w-full py-32 px-6 bg-black relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Featured <span className="text-gradient">Work.</span>
          </h2>
          <div className="w-20 h-1 bg-brand-primary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between p-8 rounded-2xl border border-white/5 bg-[#0a0a0a] hover:bg-[#111] transition-all overflow-hidden"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-medium text-brand-primary tracking-wider uppercase">
                    {project.category}
                  </span>
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-white transition-colors"
                  >
                    {project.icon}
                  </a>
                </div>
                
                <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-brand-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {project.description}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-2">
                {project.techStack.map(tech => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 text-xs font-medium bg-white/5 text-muted-foreground rounded-full border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
