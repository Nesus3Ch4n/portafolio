import Link from "next/link"
import { ArrowRight, Calendar, Clock, Newspaper } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaBadge } from "@/components/ui/tesla-badge"
import {
  CordiaCard,
  CordiaCardHeader,
  CordiaCardIcon,
  CordiaCardTitle,
  CordiaCardDescription,
  CordiaCardFooter,
} from "@/components/ui/cordia-card"

const blogPosts = [
  {
    title: "Muy pronto",
    excerpt: "Lorem...",
    date: "15 Feb 2024",
    readTime: "2 min",
    category: "Arquitectura",
    slug: "#",
  }
]

export function Blog() {
  return (
    <TeslaSection
      id="blog"
      variant="default"
      label="Blog"
      title="Experiencias y Conocimiento"
      description="Comparto mis experiencias, aprendizajes y reflexiones sobre desarrollo de software, arquitectura y las mejores practicas de la industria."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {blogPosts.map((post) => (
          <CordiaCard key={post.slug}>
            <CordiaCardHeader>
              <TeslaBadge variant="primary">{post.category}</TeslaBadge>
              <div className="flex items-center gap-4 text-muted-foreground text-xs">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
              </div>
            </CordiaCardHeader>
            <CordiaCardIcon>
              <Newspaper strokeWidth={1.5} />
            </CordiaCardIcon>
            <CordiaCardTitle className="mb-3">
              <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                {post.title}
              </Link>
            </CordiaCardTitle>
            <CordiaCardDescription className="mb-4">{post.excerpt}</CordiaCardDescription>
            <CordiaCardFooter>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center text-primary text-sm font-medium hover:underline underline-offset-4"
              >
                Leer mas
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </CordiaCardFooter>
          </CordiaCard>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/blog" className="tesla-btn-secondary">
          En construccion
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </TeslaSection>
  )
}