"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, CheckCircle, MessageCircle, Shield, Banknote } from "lucide-react"
import { useState } from "react"

export function PaymentSection() {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopied(field)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section id="payment" className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-accent uppercase tracking-widest mb-2">Secure Payment</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">Payment Information</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Make payment to the account below and send your receipt for instant delivery
          </p>
        </div>

        <Card className="border-2 border-border bg-card shadow-lg overflow-hidden">
          <CardHeader className="bg-primary text-primary-foreground p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <Banknote className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl">OPay Account</CardTitle>
                  <p className="text-primary-foreground/80 text-sm mt-1">Bank Transfer</p>
                </div>
              </div>
              <Badge className="bg-accent text-accent-foreground">
                <Shield className="h-3 w-3 mr-1" />
                Verified
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Business Name */}
              <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Business Name</p>
                  <p className="font-semibold text-lg">UMEH KELECHI HENRY</p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard("UMEH KELECHI HENRY", "name")}
                  className="shrink-0"
                >
                  {copied === "name" ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </>
                  )}
                </Button>
              </div>

              {/* Account Number */}
              <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Account Number</p>
                  <p className="font-mono font-bold text-2xl tracking-wider">7045027431</p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard("7045027431", "account")}
                  className="shrink-0"
                >
                  {copied === "account" ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </>
                  )}
                </Button>
              </div>

              {/* Bank Name */}
              <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Bank</p>
                  <p className="font-semibold text-lg">OPay</p>
                </div>
              </div>

              {/* Important Notice */}
              <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 mt-6">
                <h4 className="font-semibold text-foreground mb-2">After Payment:</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    Take a screenshot of your payment receipt
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    Include the book title(s) you want to download
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    Send to our WhatsApp for instant delivery
                  </li>
                </ul>
              </div>

              {/* WhatsApp Button */}
              <Button 
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-6 text-base"
                onClick={() => window.open("https://wa.me/2347045027431?text=Hello%20STAR%20BOOKS!%20I%20just%20made%20a%20payment%20for%20an%20ebook.", "_blank")}
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Send Payment Receipt via WhatsApp
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
