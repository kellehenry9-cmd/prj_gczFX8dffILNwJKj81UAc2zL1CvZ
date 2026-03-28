import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Eye } from "lucide-react"

interface BookCardProps {
  title: string
  author: string
  price: string
  category: string
  coverImage: string
  featured?: boolean
}

export function BookCard({ title, author, price, category, coverImage, featured }: BookCardProps) {
  return (
    <Card className="group overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300">
      <CardContent className="p-0 relative">
        <div className="aspect-[3/4] relative bg-muted overflow-hidden">
          <Image
            src={coverImage}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {featured && (
            <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
              Featured
            </Badge>
          )}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-3 p-4">
        <Badge variant="secondary" className="text-xs">
          {category}
        </Badge>
        <div>
          <h3 className="font-serif font-semibold text-lg leading-tight line-clamp-2">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{author}</p>
        </div>
        <div className="flex items-center justify-between w-full mt-2">
          <span className="font-bold text-lg">{price}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="h-9 w-9">
              <Eye className="h-4 w-4" />
            </Button>
            <Button size="icon" className="h-9 w-9 bg-primary text-primary-foreground">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
