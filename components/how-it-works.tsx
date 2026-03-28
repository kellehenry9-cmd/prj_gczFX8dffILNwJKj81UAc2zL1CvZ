import { Search, CreditCard, Download, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Browse & Select",
    description: "Explore our collection and find the perfect ebook or PDF for your needs.",
    step: "01"
  },
  {
    icon: CreditCard,
    title: "Make Payment",
    description: "Pay securely via OPay transfer to our verified business account.",
    step: "02"
  },
  {
    icon: CheckCircle,
    title: "Confirm Payment",
    description: "Send your payment receipt via WhatsApp for quick verification.",
    step: "03"
  },
  {
    icon: Download,
    title: "Instant Download",
    description: "Receive your download link immediately after payment confirmation.",
    step: "04"
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-secondary/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-accent uppercase tracking-widest mb-2">Simple Process</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">How It Works</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Get your favorite ebooks in just a few simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                <div className="relative inline-block mb-6">
                  <span className="absolute -top-2 -left-2 font-serif text-6xl font-bold text-accent/20">
                    {step.step}
                  </span>
                  <div className="relative h-16 w-16 rounded-full bg-card border-2 border-border flex items-center justify-center shadow-sm">
                    <step.icon className="h-7 w-7 text-foreground" />
                  </div>
                </div>
                <h3 className="font-serif font-semibold text-xl mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
              
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
