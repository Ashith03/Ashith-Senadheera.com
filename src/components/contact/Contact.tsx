"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="w-full py-32 px-6 bg-[#050505] relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Let's <span className="text-gradient">Connect.</span>
          </h2>
          <div className="w-20 h-1 bg-brand-primary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities 
              to be part of your visions. Whether you're a student looking for guidance 
              or a team looking for an engineer, feel free to reach out.
            </p>

            <div className="flex flex-col gap-6 mt-8">
              <div className="flex items-center gap-4 text-muted-foreground hover:text-white transition-colors">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center bg-white/5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white mb-1">Email</p>
                  <a href="mailto:ashithsenadeera@gmail.com">ashithsenadeera@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground hover:text-white transition-colors">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center bg-white/5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white mb-1">Location</p>
                  <p>Sri Lanka</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Directing forms to Web3Forms for a quick backend-less solution, 
                as specified in the implementation plan options */}
            <form 
              action="https://api.web3forms.com/submit" 
              method="POST"
              className="flex flex-col gap-6 p-8 rounded-2xl border border-white/5 bg-[#0a0a0a]"
            >
              <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
              <input type="hidden" name="subject" value="New Contact Form Submission from Portfolio" />
              <input type="hidden" name="redirect" value="https://web3forms.com/success" />
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-muted-foreground">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  required
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary/50 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary/50 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Your message here..."
                  required
                  className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary/50 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="group w-full py-4 mt-2 bg-white text-black font-semibold rounded-lg hover:bg-brand-primary transition-colors flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
