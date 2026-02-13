"use client"

import { useRouter } from "next/navigation"
import { Building2, CreditCard, Users } from "lucide-react"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"

const mainOptions = [
  {
    id: "pay-by-tour",
    name: "Pay by Tour",
    icon: CreditCard,
    price: "15,000",
    currency: "IQD",
    description: "Pay only for the tours you create. Perfect for occasional use.",
    features: [
      "Pay per tour",
      "No monthly commitment",
      "Full 3D tour features",
      "Secure hosting",
    ],
  },
  {
    id: "pro-plan",
    name: "Pro Plan",
    icon: Building2,
    price: "Starting at",
    currency: "50,000 IQD/month",
    description: "Designed for contractors and small companies. Choose the plan that fits your needs.",
    features: [
      "Monthly subscription",
      "Multiple plans available",
      "Perfect for small teams",
      "Scalable options",
    ],
  },
  {
    id: "customized",
    name: "Customized",
    icon: Users,
    price: "Custom",
    currency: "Pricing",
    description: "Tailored solutions for large enterprises. Let's discuss your specific needs.",
    features: [
      "Custom pricing",
      "Dedicated support",
      "Enterprise features",
      "Flexible terms",
    ],
  },
]

export default function Pricing() {
  const router = useRouter()

  const handleSelectOption = (optionId: string) => {
    if (optionId === "pay-by-tour") {
      router.push(`/payment?plan=pay-by-tour`)
    } else if (optionId === "pro-plan") {
      router.push(`/pricing/order-support`)
    } else if (optionId === "customized") {
      router.push(`/contact`)
    }
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <motion.div 
        className="mb-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-4 text-xs uppercase tracking-[0.5em] text-primary/70 font-medium">Pricing</p>
        <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
          Choose Your Plan
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Flexible pricing options to suit your needs. From pay-per-tour to enterprise solutions.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-3 mb-20">
        {mainOptions.map((option, index) => {
          const Icon = option.icon
          return (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className={`group relative flex h-full flex-col border-2 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 ${
                  option.id === "pro-plan"
                    ? "border-primary/50 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent ring-2 ring-primary/20 shadow-lg shadow-primary/10" 
                    : "border-primary/10 bg-gradient-to-br from-primary/5 via-primary/5 to-transparent hover:border-primary/30"
                }`}
              >
                {option.id === "pro-plan" && (
                  <motion.div 
                    className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                  >
                    <span className="rounded-full bg-gradient-to-r from-primary to-primary-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-primary/30">
                      Most Popular
                    </span>
                  </motion.div>
                )}
                <CardHeader className="pb-4">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold">{option.name}</CardTitle>
                  <CardDescription className="text-base">{option.description}</CardDescription>
                  <div className="mt-6">
                    {option.price === "Custom" ? (
                      <span className="text-5xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                        {option.price}
                      </span>
                    ) : (
                      <div className="flex flex-col">
                        {option.price !== "Starting at" ? (
                          <div className="flex items-baseline gap-2">
                            <span className="text-5xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                              {option.price}
                            </span>
                            <span className="text-muted-foreground text-lg">{option.currency}</span>
                          </div>
                        ) : (
                          <div className="flex flex-col">
                            <span className="text-2xl font-semibold text-muted-foreground">{option.price}</span>
                            <span className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent mt-2">
                              {option.currency}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col pt-0">
                  <ul className="mb-8 flex-1 space-y-4">
                    {option.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                        </div>
                        <span className="text-muted-foreground leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <ShinyButton
                    className={`w-full ${option.id === "pro-plan" ? 'shadow-lg shadow-primary/20' : ''}`}
                    onClick={() => handleSelectOption(option.id)}
                  >
                    {option.id === "customized" ? "Contact Us" : "Get Started"}
                  </ShinyButton>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
