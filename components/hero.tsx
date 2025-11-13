"use client"

import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import { Flag, Eye as IconEye } from "lucide-react"
import Image from "next/image"

interface HeroData {
  name: string
  role: string
  tagline: string
  description: string
  image?: string
  cta: {
    primary: string
    secondary: string
  }
}

export function Hero({ data }: { data: HeroData }) {
  const [countdown, setCountdown] = useState<number | null>(null)
  const [raceStarted, setRaceStarted] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const scrollRef = useRef<number | null>(null)
  const transformRef = useRef<number>(0)
  const velocityRef = useRef<number>(0)

  const startCountdown = () => {
    // clear any existing timer
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }

    // stop any ongoing auto-scroll
    if (scrollRef.current) {
      cancelAnimationFrame(scrollRef.current)
      scrollRef.current = null
    }

    setCountdown(3)
    setRaceStarted(false)

    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null) return null
        if (prev <= 1) {
          // Countdown finished
          if (timerRef.current) {
            clearInterval(timerRef.current)
            timerRef.current = null
          }
          // hide countdown and start scrolling
          setCountdown(null)
          setRaceStarted(true)
          // start the auto-scroll tour shortly after the last tick
          setTimeout(() => startAutoScroll(), 200)
          return null
        }
        return prev - 1
      })
    }, 1000)
  }

  useEffect(() => {
    // no auto-start: user should press the Start button to begin the countdown and tour.
    // ensure we start at the top when the page loads / after refresh
    try {
      if (typeof window !== "undefined") window.scrollTo(0, 0)
    } catch (e) {
      /* ignore */
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      if (scrollRef.current) {
        cancelAnimationFrame(scrollRef.current)
        scrollRef.current = null
      }
      // restore any transform and native scrolling
      try {
        const pageEl = document.getElementById("page-content") as HTMLElement | null
        if (pageEl) {
          pageEl.style.transform = ""
          pageEl.style.willChange = ""
        }
        document.documentElement.style.overflow = ""
      } catch (e) {
        /* ignore */
      }
    }
  }, [])

  // Auto-scroll using GPU-accelerated transform on #page-content
  const startAutoScroll = () => {
    if (typeof window === "undefined") return

    const pageEl = document.getElementById("page-content") as HTMLElement | null
    if (!pageEl) {
      // fallback to scroll-based approach
      startAutoScrollFallback()
      return
    }

    // prevent native scrolling while we animate the transform
    try {
      document.documentElement.style.overflow = "hidden"
    } catch (e) {
      /* ignore */
    }

    // parameters
    const speed = 200 // px/s overall speed (faster)
    const maxPerFrame = 12 // px cap per frame

    transformRef.current = 0
    let lastTime = performance.now()

    const maxTranslate = pageEl.scrollHeight - window.innerHeight

    const step = (time: number) => {
      const dt = time - lastTime
      lastTime = time
        let distance = (speed * dt) / 1000
        if (distance > maxPerFrame) distance = maxPerFrame

        // update velocity (px/s) and transform
        velocityRef.current = dt > 0 ? (distance * 1000) / dt : 0
        transformRef.current = Math.min(maxTranslate, transformRef.current + distance)
        // apply GPU transform
        pageEl.style.willChange = "transform"
        pageEl.style.transform = `translateY(${-transformRef.current}px)`

      if (transformRef.current >= maxTranslate - 1) {
        // reached bottom
        if (scrollRef.current) {
          cancelAnimationFrame(scrollRef.current)
          scrollRef.current = null
        }
        // restore native scrolling
        try {
          document.documentElement.style.overflow = ""
        } catch (e) {
          /* ignore */
        }
        try {
          window.removeEventListener("click", stopAutoScroll)
        } catch (e) {
          /* ignore */
        }
        return
      }

      scrollRef.current = requestAnimationFrame(step)
    }

    // start the animation
    if (scrollRef.current) {
      cancelAnimationFrame(scrollRef.current)
      scrollRef.current = null
    }
    lastTime = performance.now()
    scrollRef.current = requestAnimationFrame(step)

    // clicking should stop the transform-based scroll
    try {
      window.addEventListener("click", stopAutoScroll, { once: true })
      window.addEventListener("wheel", stopAutoScroll, { once: true, passive: true })
      window.addEventListener("touchstart", stopAutoScroll, { once: true, passive: true })
      window.addEventListener("keydown", stopAutoScroll, { once: true })
    } catch (e) {
      window.addEventListener("click", stopAutoScroll as EventListener)
      window.addEventListener("wheel", stopAutoScroll as EventListener)
      window.addEventListener("touchstart", stopAutoScroll as EventListener)
      window.addEventListener("keydown", stopAutoScroll as EventListener)
    }
  }

  // Fallback: previous scroll-based approach if page-content isn't present
  const startAutoScrollFallback = () => {
    const speed = 140
    const maxPerFrame = 8
    let lastTime = performance.now()

    const step = (time: number) => {
      const dt = time - lastTime
      lastTime = time
  let distance = (speed * dt) / 1000
  if (distance > maxPerFrame) distance = maxPerFrame
  const nextY = Math.min(document.documentElement.scrollHeight - window.innerHeight, window.scrollY + distance)
  // update velocity for fallback (px/s)
  velocityRef.current = dt > 0 ? (distance * 1000) / dt : 0
  window.scrollTo(0, nextY)
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY >= maxScroll - 2) {
        if (scrollRef.current) {
          cancelAnimationFrame(scrollRef.current)
          scrollRef.current = null
        }
        try {
          window.removeEventListener("click", stopAutoScroll)
        } catch (e) {
          /* ignore */
        }
        return
      }
      scrollRef.current = requestAnimationFrame(step)
    }

    if (scrollRef.current) {
      cancelAnimationFrame(scrollRef.current)
      scrollRef.current = null
    }
    lastTime = performance.now()
    scrollRef.current = requestAnimationFrame(step)
    try {
      window.addEventListener("click", stopAutoScroll, { once: true })
    } catch (e) {
      window.addEventListener("click", stopAutoScroll as EventListener)
    }
  }

  const stopAutoScroll = () => {
    // If there's an ongoing RAF, cancel it now and perform a smooth deceleration
    if (scrollRef.current) {
      cancelAnimationFrame(scrollRef.current)
      scrollRef.current = null
    }

    // reflect that the race/tour stopped so Start can be used again
    setRaceStarted(false)

    // perform a smooth deceleration using the last tracked velocity
    const smoothStop = () => {
      try {
        const pageEl = document.getElementById("page-content") as HTMLElement | null
        const yStart = Math.max(0, transformRef.current || 0)
        const v0 = Math.max(0, velocityRef.current || 0) // px/s
        const duration = 350 // ms for ease-out stop

        // estimate extra distance covered while decelerating linearly to 0: extra = v0 * t / 2
        const extra = (v0 * (duration / 1000)) / 2
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight
        const target = Math.min(maxScroll, yStart + extra)

        let startTime = performance.now()

        const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t)

        const anim = (now: number) => {
          const t = Math.min(1, (now - startTime) / duration)
          const eased = easeOutQuad(t)
          const current = yStart + (target - yStart) * eased
          // apply transform if pageEl still exists
          if (pageEl) {
            pageEl.style.willChange = "transform"
            pageEl.style.transform = `translateY(${-Math.round(current)}px)`
          }

          if (t < 1) {
            scrollRef.current = requestAnimationFrame(anim)
            return
          }

          // finalise: remove transform and sync native scroll
          try {
            if (pageEl) {
              pageEl.style.transform = ""
              pageEl.style.willChange = ""
            }
            document.documentElement.style.overflow = ""
            window.scrollTo({ top: Math.round(target), left: 0 })
          } catch (e) {
            /* ignore */
          }
        }

        scrollRef.current = requestAnimationFrame(anim)
      } catch (e) {
        // fallback: try to restore native scroll directly
        try {
          const y = Math.max(0, Math.round(transformRef.current || 0))
          document.documentElement.style.overflow = ""
          window.scrollTo(0, y)
        } catch (err) {
          /* ignore */
        }
      }
    }

    smoothStop()

    // ensure any listeners are removed
    try {
      window.removeEventListener("click", stopAutoScroll)
      window.removeEventListener("wheel", stopAutoScroll)
      window.removeEventListener("touchstart", stopAutoScroll)
      window.removeEventListener("keydown", stopAutoScroll)
    } catch (e) {
      // ignore
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10">
        {/* Speed lines effect */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-px bg-gradient-to-r from-transparent via-primary to-transparent"
              style={{
                top: `${20 + i * 15}%`,
                width: "100%",
              }}
              animate={{ x: ["-100%", "100%"] }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Number.POSITIVE_INFINITY,
              }}
            />
          ))}
        </div>

        {/* Neon glow orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl opacity-30" />
      </div>

      <motion.div
        className="max-w-6xl mx-auto px-4 md:px-8 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {countdown !== null && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-8xl font-black text-primary neon-glow"
              key={String(countdown)}
              animate={{ scale: [1, 1.5], opacity: [1, 0] }}
              transition={{ duration: 0.8 }}
            >
              {countdown ?? ''}
            </motion.div>
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants} className="mb-6">
              <span className="lap-badge">
                <Flag size={14} />
                Welcome to My Garage
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl font-black mb-4 leading-tight"
              style={{
                background: "linear-gradient(135deg, rgb(229, 45, 41), rgb(255, 180, 0), rgb(229, 45, 41))",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 30px rgba(229, 45, 41, 0.4)",
                filter: "drop-shadow(0 0 8px rgba(229, 45, 41, 0.3))",
              }}
            >
              {data.name}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-primary font-bold mb-2 tracking-wider"
            >
              {data.role}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-foreground/70 mb-8 leading-relaxed font-medium italic"
            >
              "{data.tagline}"
            </motion.p>

            <motion.p variants={itemVariants} className="text-base md:text-lg text-foreground/60 mb-8 leading-relaxed">
              {data.description}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 items-start">
              <motion.button
                onClick={() => startCountdown()}
                className="px-8 py-3 rounded-lg border-2 border-primary text-foreground font-bold hover:bg-primary/10 transition-all"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {data.cta.secondary}
              </motion.button>
            </motion.div>
          </motion.div>

          {data.image && (
            <motion.div variants={itemVariants} className="flex justify-center items-center">
              <div className="relative w-full max-w-sm">
                {/* Glow effect background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-accent/20 rounded-full blur-2xl opacity-60" />

                <div
                  className="relative w-full aspect-square rounded-full overflow-hidden border-2 border-primary"
                  style={{
                    boxShadow: "0 0 30px rgba(229, 45, 41, 0.4), inset 0 0 30px rgba(229, 45, 41, 0.1)",
                  }}
                >
                  <Image
                    src={data.image || "/placeholder.svg"}
                    alt={data.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Scroll indicator with race flag */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
