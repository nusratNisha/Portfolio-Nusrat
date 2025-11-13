"use client"

import { motion } from "framer-motion"
import { GraduationCap } from "lucide-react"

interface Education {
  degree: string
  institution: string
  year: string
  highlights: string[]
}

interface AwardType {
  title: string
  organization: string
  year: string
  description: string
}

interface CertificationsData {
  education: Education[]
  awards: AwardType[]
}

export function Certifications({ data }: { data: CertificationsData }) {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="certifications" className="section-container scroll-mt-20 bg-secondary/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Education & Awards</h2>
        <p className="text-lg text-foreground/60">Academic achievements and professional recognition</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Education */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-primary" />
            Education
          </h3>

          <div className="space-y-4">
            {data.education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-effect p-6 rounded-lg hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-bold text-foreground">{edu.degree}</h4>
                  <span className="text-sm text-primary font-medium">{edu.year}</span>
                </div>
                <p className="text-foreground/60 text-sm mb-3">{edu.institution}</p>
                <ul className="space-y-1">
                  {edu.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-foreground/60 text-sm">
                      <div className="w-1 h-1 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Awards */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            {/* Award icon will be added here */}
            Awards
          </h3>

          <div className="space-y-4">
            {data.awards.map((award, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-effect p-6 rounded-lg hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-bold text-foreground">{award.title}</h4>
                  <span className="text-sm text-primary font-medium">{award.year}</span>
                </div>
                <p className="text-foreground/60 text-sm mb-2">{award.organization}</p>
                <p className="text-foreground/50 text-sm">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
