"use client"

import { motion } from "framer-motion"
import { Flag, Gauge } from "lucide-react"

interface ExperienceItem {
  company: string
  position: string
  period: string
  description: string
  highlights: string[]
}

export function Experience({ data }: { data: ExperienceItem[] }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="experience" className="section-container scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-2">Race Timeline</h2>
        <p className="text-lg text-foreground/70">Track record of checkpoints and pit stops</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="space-y-6"
      >
        {data.map((item, index) => (
          <motion.div key={`${item.company}-${index}`} variants={itemVariants} className="relative">
            <div className="absolute -left-8 top-6 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-primary border-4 border-background flex items-center justify-center">
                <span className="text-xs font-black text-primary-foreground">{index + 1}</span>
              </div>
              {index < data.length - 1 && (
                <div className="absolute top-6 h-12 w-1 bg-gradient-to-b from-primary to-transparent" />
              )}
            </div>

            <div className="neon-border glass-effect p-8 rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all speed-card ml-4">
              <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-2 rounded-lg bg-primary/20 mt-1">
                    <Flag className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-foreground mb-1">{item.position}</h3>
                    <p className="text-primary font-bold">{item.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground/60 font-semibold">
                  <Gauge size={16} />
                  {item.period}
                </div>
              </div>

              <p className="text-foreground/70 mb-4 leading-relaxed">{item.description}</p>

              <div className="space-y-2">
                {item.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <p className="text-foreground/60 text-sm">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
