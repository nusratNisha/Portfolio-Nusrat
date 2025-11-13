import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Certifications } from "@/components/certifications"
import { Contact } from "@/components/contact"
import { Resume } from "@/components/resume"

async function getData() {
  const heroData = await import("@/data/hero.json").then((m) => m.default)
  const aboutData = await import("@/data/about.json").then((m) => m.default)
  const experienceData = await import("@/data/experience.json").then((m) => m.default)
  const projectsData = await import("@/data/projects.json").then((m) => m.default)
  const certificationsData = await import("@/data/certifications.json").then((m) => m.default)
  const contactData = await import("@/data/contact.json").then((m) => m.default)

  return {
    hero: heroData,
    about: aboutData,
    experience: experienceData,
    projects: projectsData,
    certifications: certificationsData,
    contact: contactData,
  }
}

export default async function Home() {
  const data = await getData()

  return (
    <main className="min-h-screen">
      <Navbar />
      <div id="page-content">
        <Hero data={data.hero} />
        <About data={data.about} />
        <Experience data={data.experience} />
        <Projects data={data.projects} />
        <Certifications data={data.certifications} />
        <Resume />
        <Contact data={data.contact} />
      </div>
    </main>
  )
}
