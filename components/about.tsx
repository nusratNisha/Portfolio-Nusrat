"use client"

import { motion } from "framer-motion"
import { Zap, Cpu, Target } from "lucide-react"

interface AboutData {
  title: string
  bio: string
  highlights: string[]
  skills: {
    languages: string[]
    frameworks: string[]
    tools: string[]
    specialization: string[]
  }
}

export function About({ data }: { data: AboutData }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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

  const skillCategories = [
    { title: "Languages", items: data.skills.languages, icon: Cpu, color: "text-primary" },
    { title: "Frameworks & Tools", items: data.skills.frameworks, icon: Zap, color: "text-accent" },
    { title: "Specialization", items: data.skills.specialization, icon: Target, color: "text-primary" },
  ]

  return (
  <section id="about" className="section-container scroll-mt-20 py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-2">The Pit Crew</h2>
        <p className="text-lg text-foreground/70 italic">"Behind every great driver is a great pit crew"</p>
      </motion.div>

  <div className="grid md:grid-cols-2 gap-6 items-start">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.p variants={itemVariants} className="text-lg text-foreground/70 mb-4 leading-relaxed">
            {data.bio}
          </motion.p>

          <motion.div variants={itemVariants} className="space-y-3 pt-6">
            {data.highlights.map((highlight) => (
              <div key={highlight} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0 pit-pulse" />
                <p className="text-foreground/60">{highlight}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="neon-border glass-effect p-6 rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all speed-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className={`w-5 h-5 ${category.color}`} />
                  <h3 className="font-bold text-foreground text-lg">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full bg-primary/15 text-foreground text-sm font-semibold border border-primary/30 hover:border-primary transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
