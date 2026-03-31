"use client";

import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Engineering",
      skills: ["React", "Next.js", "Node.js", "Python", "TypeScript", "Tailwind CSS", "Firebase", "Git"]
    },
    {
      title: "Content Creation",
      skills: ["Premiere Pro", "OBS Studio", "Photoshop", "Content Strategy", "SEO", "Scriptwriting"]
    },
    {
      title: "Soft Skills",
      skills: ["Public Speaking", "Mentorship", "Problem Solving", "Time Management", "Leadership"]
    }
  ];

  return (
    <section id="skills" className="w-full py-32 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Technical <span className="text-gradient-amber">Arsenal.</span>
          </h2>
          <div className="w-20 h-1 bg-brand-primary rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-8 rounded-2xl glass hover:bg-white/5 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-6 text-white border-b border-white/10 pb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-black/40 text-muted-foreground border border-white/5 rounded-md text-sm cursor-default hover:text-white hover:border-brand-primary/50 transition-colors"
                  >
                    {skill}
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
