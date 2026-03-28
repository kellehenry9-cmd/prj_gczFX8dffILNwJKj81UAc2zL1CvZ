import { BookCard } from "./book-card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const books = [
  {
    title: "The Art of Financial Freedom",
    author: "James Collins",
    price: "₦2,500",
    category: "Finance",
    coverImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=600&fit=crop",
    featured: true
  },
  {
    title: "Mindset Mastery",
    author: "Sarah Thompson",
    price: "₦1,800",
    category: "Self-Help",
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=600&fit=crop",
  },
  {
    title: "Digital Marketing Secrets",
    author: "Michael Adeyemi",
    price: "₦3,000",
    category: "Business",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=600&fit=crop",
    featured: true
  },
  {
    title: "The Entrepreneur&apos;s Guide",
    author: "David Okonkwo",
    price: "₦2,200",
    category: "Business",
    coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
  },
  {
    title: "Healthy Living Blueprint",
    author: "Dr. Amara Eze",
    price: "₦1,500",
    category: "Health",
    coverImage: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400&h=600&fit=crop",
  },
  {
    title: "Python Programming",
    author: "Tech Academy",
    price: "₦4,000",
    category: "Technology",
    coverImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=600&fit=crop",
    featured: true
  },
  {
    title: "Leadership Excellence",
    author: "Chief Williams",
    price: "₦2,800",
    category: "Leadership",
    coverImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=600&fit=crop",
  },
  {
    title: "Investment Strategies",
    author: "Ngozi Okafor",
    price: "₦3,500",
    category: "Finance",
    coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=600&fit=crop",
  },
]

export function BooksSection() {
  return (
    <section id="books" className="py-24 px-6 bg-secondary/50">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-2">Our Collection</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">Featured Books</h2>
          </div>
          <Button variant="outline" className="self-start md:self-auto">
            View All Books
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {books.map((book, index) => (
            <BookCard key={index} {...book} />
          ))}
        </div>
      </div>
    </section>
  )
}
