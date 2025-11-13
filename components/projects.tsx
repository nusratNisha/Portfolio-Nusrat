"use client"

import { motion } from "framer-motion"
import { ExternalLink, Zap } from "lucide-react"

interface ProjectItem {
  title: string
  description: string
  technologies: string[]
  highlights: string[]
  link: string
}

export function Projects({ data }: { data: ProjectItem[] }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="section-container scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-2">The Garage Showcase</h2>
        <p className="text-lg text-foreground/70">Race cars and pit boxes in action</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-6"
      >
        {data.map((project, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="neon-border glass-effect rounded-lg overflow-hidden group hover:shadow-lg hover:shadow-primary/40 transition-all flex flex-col h-full speed-card"
          >
            <div className="p-6 pb-4 flex-1 flex flex-col border-b border-primary/20">
              <div className="flex items-start justify-between mb-2 gap-2">
                <h3 className="text-xl font-black text-foreground group-hover:text-primary transition-colors flex-1">
                  {project.title}
                </h3>
                <Zap className="w-5 h-5 text-primary flex-shrink-0" />
              </div>

              <p className="text-foreground/70 text-sm mb-4 flex-1">{project.description}</p>

              {/* Highlights */}
              <div className="space-y-2 mb-4">
                {project.highlights.slice(0, 2).map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <div className="w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                    <p className="text-foreground/60 text-xs">{highlight}</p>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 rounded text-xs bg-primary/15 text-primary font-bold border border-primary/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <motion.a
              href={project.link || '#'}
              target={project.link && project.link !== '#' ? '_blank' : undefined}
              rel={project.link && project.link !== '#' ? 'noopener noreferrer' : undefined}
              className="px-6 py-4 flex items-center justify-between bg-primary/5 border-t border-primary/20 group-hover:bg-primary/10 transition-colors"
              whileHover={{ x: 5 }}
            >
              <span className="text-xs text-foreground/70 font-bold uppercase tracking-wider">View Lap Data</span>
              <ExternalLink className="w-4 h-4 text-primary group-hover:text-accent transition-colors" />
            </motion.a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
