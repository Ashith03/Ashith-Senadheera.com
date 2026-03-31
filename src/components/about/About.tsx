"use client";

import { motion } from "framer-motion";
import { Code2, Video, GraduationCap, BrainCircuit } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <Code2 className="w-6 h-6 text-brand-primary" />,
      title: "Software Engineering",
      description: "Building robust, scalable applications with modern web technologies and a focus on performance."
    },
    {
      icon: <Video className="w-6 h-6 text-brand-primary" />,
      title: "Content Creation",
      description: "Educating and inspiring the next generation of ICT students through CeylonICTOfficial."
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-brand-primary" />,
      title: "Education",
      description: "Undergraduate (B.ET Hons) at the Sabaragamuwa University of Sri Lanka."
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-brand-primary" />,
      title: "Mentorship",
      description: "Simplifying complex technical concepts into accessible, practical knowledge for exam prep."
    }
  ];

  return (
    <section id="about" className="w-full py-32 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            About <span className="text-gradient">Me.</span>
          </h2>
          <div className="w-20 h-1 bg-brand-primary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Text block */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              Hello! I'm Ashith Senadeera, an ICT educator and software engineering student. 
              My journey is rooted in a deep passion for technology and a commitment to making it 
              accessible to others.
            </p>
            <p>
              Through <strong className="text-white">Ceylon ICT</strong>, I've had the privilege 
              of guiding thousands of students in Sri Lanka, helping them navigate their exams 
              with simplified, practical teaching methods.
            </p>
            <p>
              Whether I'm writing code for a new software project or scripting an educational 
              video, my goal remains the same: <span className="text-white font-medium">to build impactful digital experiences 
              and empower others to do the same.</span>
            </p>
          </motion.div>

          {/* Grid of features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="p-6 rounded-2xl glass hover:bg-white/5 transition-colors group"
              >
                <div className="mb-4 bg-black/50 w-12 h-12 rounded-lg flex items-center justify-center border border-white/5 group-hover:border-brand-primary/30 transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-white font-medium mb-2">{card.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
