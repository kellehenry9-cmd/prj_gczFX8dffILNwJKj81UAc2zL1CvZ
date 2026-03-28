import { ArrowRight, Download, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-6">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance leading-tight">
          Premium Knowledge<br />
          <span className="text-muted-foreground">meets Instant Access</span>
        </h1>
        
        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
          Discover and download high-quality ebooks and PDFs. From personal growth to business mastery, 
          find the knowledge you need to succeed.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground px-8 py-6 text-base">
            <BookOpen className="mr-2 h-5 w-5" />
            Browse Collection
          </Button>
          <Button variant="outline" size="lg" className="px-8 py-6 text-base">
            Learn More
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto">
          <div className="text-center">
            <p className="font-serif text-3xl md:text-4xl font-bold">500+</p>
            <p className="text-sm text-muted-foreground mt-1">Ebooks</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl md:text-4xl font-bold">10K+</p>
            <p className="text-sm text-muted-foreground mt-1">Downloads</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl md:text-4xl font-bold">24/7</p>
            <p className="text-sm text-muted-foreground mt-1">Access</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <Download className="h-5 w-5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  )
}
