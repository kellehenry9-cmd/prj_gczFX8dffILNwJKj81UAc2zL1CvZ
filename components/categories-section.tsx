import { Card, CardContent } from "@/components/ui/card"
import { 
  BookOpen, 
  TrendingUp, 
  Heart, 
  Code, 
  Lightbulb, 
  Users,
  GraduationCap,
  Briefcase
} from "lucide-react"

const categories = [
  { name: "Business", icon: Briefcase, count: 85 },
  { name: "Self-Help", icon: Lightbulb, count: 62 },
  { name: "Finance", icon: TrendingUp, count: 48 },
  { name: "Technology", icon: Code, count: 73 },
  { name: "Health", icon: Heart, count: 41 },
  { name: "Leadership", icon: Users, count: 36 },
  { name: "Education", icon: GraduationCap, count: 94 },
  { name: "Fiction", icon: BookOpen, count: 57 },
]

export function CategoriesSection() {
  return (
    <section id="categories" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-accent uppercase tracking-widest mb-2">Browse By</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">Categories</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Explore our diverse collection organized by topics that matter to you
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Card 
              key={category.name} 
              className="group cursor-pointer hover:shadow-lg hover:border-accent/50 transition-all duration-300"
            >
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                  <category.icon className="h-7 w-7 text-foreground group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-semibold text-lg">{category.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{category.count} books</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
