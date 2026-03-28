import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { BooksSection } from "@/components/books-section"
import { CategoriesSection } from "@/components/categories-section"
import { HowItWorks } from "@/components/how-it-works"
import { PaymentSection } from "@/components/payment-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <BooksSection />
      <CategoriesSection />
      <HowItWorks />
      <PaymentSection />
      <Footer />
    </main>
  )
}
