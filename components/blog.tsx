import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaBadge } from "@/components/ui/tesla-badge"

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
          <div
            key={post.slug}
            className="bg-card border border-border rounded-[4px] p-6 transition-all duration-200 hover:border-pale-silver"
          >
            <div className="flex items-center justify-between mb-4">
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
            </div>
            <h3 className="text-lg font-medium text-foreground mb-3">
              <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                {post.title}
              </Link>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center text-primary text-sm font-medium hover:underline underline-offset-4"
            >
              Leer mas
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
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