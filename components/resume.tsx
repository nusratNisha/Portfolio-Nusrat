"use client"

import { motion } from "framer-motion"
import { Eye as IconEye, Download } from "lucide-react"

export function Resume() {
  return (
    // use section-container but reduce vertical padding for this section
    <section id="resume" className="section-container scroll-mt-20 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="neon-border glass-effect p-8 md:p-12 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-2">Resume</h2>
          <p className="text-foreground/70 mb-6">View or download my resume.</p>

          <div className="flex items-center justify-center gap-4">
            <motion.a
              href="/resume/NusratNisha-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <IconEye size={18} />
              View Resume
            </motion.a>

            <motion.a
              href="/resume/NusratNisha-resume.pdf"
              download="NusratNisha-resume.pdf"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground font-medium py-2 px-4 rounded-lg transition-colors border border-primary"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={18} />
              Download Resume
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
