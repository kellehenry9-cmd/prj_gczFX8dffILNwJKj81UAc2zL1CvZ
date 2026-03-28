"use client"

import Link from "next/link"
import { Star, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Star className="h-6 w-6 fill-accent text-accent" />
          <span className="font-serif text-xl font-bold tracking-tight">STAR BOOKS</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#books" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Books
          </Link>
          <Link href="#categories" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Categories
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </Link>
          <Link href="#payment" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Payment
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="outline" size="sm">Contact Us</Button>
          <Button size="sm" className="bg-primary text-primary-foreground">Browse Books</Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
            <Link href="#books" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              Books
            </Link>
            <Link href="#categories" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              Categories
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              How It Works
            </Link>
            <Link href="#payment" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              Payment
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button variant="outline" size="sm">Contact Us</Button>
              <Button size="sm" className="bg-primary text-primary-foreground">Browse Books</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
