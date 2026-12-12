import { TeslaHeader } from "@/components/tesla-header"
import { TeslaHero } from "@/components/tesla-hero"
import { CasoDestacado } from "@/components/case-study"
import { GnaGallery } from "@/components/gna-gallery"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Education } from "@/components/education"
import { Blog } from "@/components/blog"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <TeslaHeader />
      <TeslaHero />
      <CasoDestacado />
      <About />
      <Skills />
      <GnaGallery />
      <Projects />
      <Education />
      <Blog />
      <Contact />
      <Footer />
    </main>
  )
}
