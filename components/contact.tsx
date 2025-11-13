"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Mail, Linkedin, Github, ArrowRight, Instagram } from "lucide-react"

function CodePenIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" />
      <path d="M12 11.5L5 7.5" />
      <path d="M12 11.5l7-4" />
      <path d="M12 22v-9" />
      <path d="M2 7l10 5 10-5" />
    </svg>
  )
}

interface ContactData {
  title: string
  description: string
  email: string
  social: Array<{
    name: string
    url: string
    icon: string
  }>
  cta: string
}

export function Contact({ data }: { data: ContactData }) {
  const iconMap: Record<string, React.ReactNode> = {
    linkedin: <Linkedin className="w-5 h-5" />,
    github: <Github className="w-5 h-5" />,
    instagram: <Instagram className="w-5 h-5" />,
    codepen: <CodePenIcon className="w-5 h-5" />,
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  return (
    <section id="contact" className="section-container scroll-mt-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold gradient-text mb-4">
          {data.title}
        </motion.h2>

        <motion.p variants={itemVariants} className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
          {data.description}
        </motion.p>
      </motion.div>

      {/* Email CTA */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col items-center gap-6 mb-12"
      >
        <motion.a
          href={`mailto:${data.email}`}
          onClick={(e) => {
            // fallback: ensure mailto works even if the browser blocks default anchor handling
            try {
              e.preventDefault()
              window.location.href = `mailto:${data.email}`
            } catch (err) {
              // last resort: let the anchor behave normally
            }
          }}
          aria-label={`Email ${data.email}`}
          variants={itemVariants}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-lg glass-effect hover:border-primary/50 text-foreground/90 hover:text-primary transition-colors"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="font-medium">{data.cta}</span>
          <ArrowRight className="w-4 h-4" />
        </motion.a>

        <p className="text-foreground/50 text-sm">or connect with me on social</p>
      </motion.div>

      {/* Social Links */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex justify-center gap-6"
      >
        {data.social.map((social) => (
          <motion.a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            className="p-3 rounded-lg glass-effect hover:border-primary/50 text-foreground/70 hover:text-primary transition-colors"
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {iconMap[social.icon] || <Mail className="w-5 h-5" />}
            <span className="sr-only">{social.name}</span>
          </motion.a>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        viewport={{ once: true }}
        className="border-t border-border mt-16 pt-8 text-center text-foreground/50 text-sm"
      >
        <p>Crafted with precision. Built with innovation.</p>
      </motion.div>
    </section>
  )
}
