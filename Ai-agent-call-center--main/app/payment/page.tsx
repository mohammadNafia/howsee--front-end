"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Check, CreditCard, Lock } from "lucide-react"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/components/providers/auth-provider"

const plans = {
  starter: {
    name: "Starter",
    price: 99,
    propertiesLimit: 10,
    toursLimit: 20,
  },
  professional: {
    name: "Professional",
    price: 299,
    propertiesLimit: 50,
    toursLimit: 100,
  },
}

function PaymentContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { currentUser, subscribeCompany, currentCompany } = useAuth()
  const [selectedPlan, setSelectedPlan] = useState<string>("professional")
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly")
  const [isProcessing, setIsProcessing] = useState(false)

  const [formData, setFormData] = useState({
    companyName: currentCompany?.name || "",
    email: currentUser?.email || "",
    phone: "",
    address: {
      street: "",
      city: "",
      state: "",
      zip: "",
      country: "USA",
    },
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",
  })

  const [termsAccepted, setTermsAccepted] = useState(false)

  useEffect(() => {
    const planParam = searchParams?.get("plan")
    if (planParam && (planParam === "starter" || planParam === "professional")) {
      setSelectedPlan(planParam)
    }
  }, [searchParams])

  const plan = plans[selectedPlan as keyof typeof plans] || plans.professional
  const monthlyPrice = plan.price
  const yearlyPrice = Math.round(plan.price * 12 * 0.85) // 15% discount
  const finalPrice = billingCycle === "monthly" ? monthlyPrice : Math.round(yearlyPrice / 12)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!termsAccepted) {
      alert("Please accept the terms and conditions")
      return
    }

    setIsProcessing(true)

    // In production, this would integrate with Stripe or similar
    // For now, we'll simulate the subscription creation
    setTimeout(() => {
      if (currentCompany) {
        subscribeCompany(currentCompany.id, selectedPlan as "starter" | "professional" | "enterprise")
      }
      setIsProcessing(false)
      router.push("/company/dashboard?success=true")
    }, 2000)
  }

  if (!currentUser) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Please sign in to continue.</p>
        <ShinyButton onClick={() => router.push("/signin")}>Sign In</ShinyButton>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-4xl font-bold">Complete Your Subscription</h1>
        <p className="text-muted-foreground">Secure checkout powered by Stripe</p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24 border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-semibold">{plan.name} Plan</span>
                  <span className="text-sm text-muted-foreground">
                    {billingCycle === "monthly" ? "Monthly" : "Yearly"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-primary" />
                  <span>{plan.propertiesLimit === Infinity ? "Unlimited" : plan.propertiesLimit} properties</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-primary" />
                  <span>{plan.toursLimit === Infinity ? "Unlimited" : plan.toursLimit} tours</span>
                </div>
              </div>

              <div className="flex gap-2 rounded-lg border border-border bg-muted p-2">
                <button
                  type="button"
                  onClick={() => setBillingCycle("monthly")}
                  className={`flex-1 rounded px-3 py-2 text-sm transition ${
                    billingCycle === "monthly"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle("yearly")}
                  className={`flex-1 rounded px-3 py-2 text-sm transition ${
                    billingCycle === "yearly"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Yearly
                  <span className="ml-1 text-xs">(Save 15%)</span>
                </button>
              </div>

              <div className="border-t border-border pt-4">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${finalPrice}/month</span>
                </div>
                {billingCycle === "yearly" && (
                  <div className="mb-2 flex justify-between text-sm text-primary">
                    <span>Yearly Discount</span>
                    <span>-15%</span>
                  </div>
                )}
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-primary">
                    ${finalPrice}
                    <span className="text-sm font-normal text-muted-foreground">/month</span>
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company Information */}
            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">Company Name</label>
                  <Input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Phone</label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Billing Address */}
            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardHeader>
                <CardTitle>Billing Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">Street Address</label>
                  <Input
                    type="text"
                    value={formData.address.street}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        address: { ...formData.address, street: e.target.value },
                      })
                    }
                    required
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">City</label>
                    <Input
                      type="text"
                      value={formData.address.city}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          address: { ...formData.address, city: e.target.value },
                        })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium">State</label>
                    <Input
                      type="text"
                      value={formData.address.state}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          address: { ...formData.address, state: e.target.value },
                        })
                      }
                      required
                    />
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">ZIP Code</label>
                    <Input
                      type="text"
                      value={formData.address.zip}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          address: { ...formData.address, zip: e.target.value },
                        })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium">Country</label>
                    <Input
                      type="text"
                      value={formData.address.country}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          address: { ...formData.address, country: e.target.value },
                        })
                      }
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
                <CardDescription>Secure payment powered by Stripe</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">Card Number</label>
                  <Input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">Cardholder Name</label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={formData.cardName}
                    onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                    required
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">Expiry Date</label>
                    <Input
                      type="text"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium">CVV</label>
                    <Input
                      type="text"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Terms & Conditions */}
            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardContent className="pt-6">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-1"
                    required
                  />
                  <span className="text-sm text-muted-foreground">
                    I agree to the{" "}
                    <a href="/terms" className="text-primary hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="/privacy" className="text-primary hover:underline">
                      Privacy Policy
                    </a>
                  </span>
                </label>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex items-center justify-between rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Lock className="h-4 w-4" />
                <span>Secure checkout</span>
              </div>
              <ShinyButton type="submit" disabled={isProcessing || !termsAccepted}>
                {isProcessing ? "Processing..." : `Subscribe for $${finalPrice}/month`}
              </ShinyButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <PaymentContent />
    </Suspense>
  )
}
