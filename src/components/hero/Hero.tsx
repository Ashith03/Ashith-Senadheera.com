"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black z-10" />
        {/* Placeholder for the user's attached image */}
        <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-30 mix-blend-luminosity">
          <Image
            src="/images/hero.jpg" // User should place 1.jpg or 2.jpg here
            alt="Ashith Senadeera"
            fill
            className="object-cover object-right"
            priority
          />
        </div>
      </div>

      <div className="container mx-auto relative z-10 flex flex-col items-start gap-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-sm text-brand-primary tracking-wider uppercase font-medium">
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
            Engineer & Content Creator
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1]">
            Building <br />
            <span className="text-gradient-amber">Digital Experiences.</span>
          </h1>
          
          <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
            I'm Ashith Senadeera. Blending engineering precision with 
            creative storytelling at CeylonICT. Welcome to my digital portfolio.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-wrap items-center gap-4 pt-4"
        >
          <a href="#projects" className="group relative px-6 py-3 bg-brand-primary text-black font-medium rounded-md overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#contact" className="px-6 py-3 glass hover:bg-white/10 text-white font-medium rounded-md transition-all flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Atmospheric lighting effects matching the amber colorgrade */}
      <div className="absolute right-1/4 top-1/4 w-[400px] h-[400px] bg-brand-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-[300px] h-[300px] bg-brand-secondary/30 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
}
