"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { ShineBorder } from "@/components/ui/shine-border"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ShinyButton } from "@/components/ui/shiny-button"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"

type AuthMode = "signin" | "signup"

export function AuthScreen({ initialMode }: { initialMode: AuthMode }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { dictionary } = useLanguage()
  const { signIn, signUp } = useAuth()

  const copy = dictionary.authFlow

  const nextDestination = searchParams?.get("next") ?? "/"

  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [displayName, setDisplayName] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    setMode(initialMode)
  }, [initialMode])

  const isSignIn = mode === "signin"
  const buttonLabel = isSignIn ? copy.actions.signIn : copy.actions.signUp
  const loadingLabel = isSignIn ? copy.states.signingIn : copy.states.signingUp

  const helperText = useMemo(
    () =>
      isSignIn
        ? { label: copy.helpers.needAccount, action: copy.tabs.signUp }
        : { label: copy.helpers.haveAccount, action: copy.tabs.signIn },
    [copy.helpers.haveAccount, copy.helpers.needAccount, copy.tabs.signIn, copy.tabs.signUp, isSignIn]
  )

  const switchMode = () => {
    setMode(isSignIn ? "signup" : "signin")
    setError(null)
    setSuccessMessage(null)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus("loading")
    setError(null)
    setSuccessMessage(null)

    if (!email || !password) {
      setError(copy.errors.requiredFields)
      setStatus("idle")
      return
    }

    if (!isSignIn && password.length < 6) {
      setError(copy.errors.passwordShort)
      setStatus("idle")
      return
    }

    if (!isSignIn) {
      const result = await signUp({ email, password, displayName })
      if (!result.success) {
        setError(copy.errors.accountExists)
        setStatus("idle")
        return
      }
      setSuccessMessage(copy.states.signUpSuccess)
      setStatus("success")
      setTimeout(() => router.push(nextDestination), 900)
      return
    }

    const result = await signIn(email, password)
    if (!result.success) {
      setError(copy.errors.invalidCredentials)
      setStatus("idle")
      return
    }
    setSuccessMessage(copy.states.signInSuccess)
    setStatus("success")
    setTimeout(() => router.push(nextDestination), 800)
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-20">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center space-y-3">
          <p className="text-xs uppercase tracking-[0.6em] text-muted-foreground">{copy.kicker}</p>
          <h1 className="text-4xl font-semibold tracking-tight">{copy.heading}</h1>
          <p className="text-base text-muted-foreground">{copy.subheading}</p>
        </div>
        <ShineBorder className="bg-background/40">
          <Card className="border-0 bg-background/60 shadow-xl backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-2xl">
                {isSignIn ? copy.tabs.signIn : copy.tabs.signUp}
              </CardTitle>
              <CardDescription>{copy.description}</CardDescription>
              <div className="mt-4 flex space-x-2 rounded-full border border-border p-1">
                {(["signin", "signup"] as AuthMode[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setMode(tab)
                      setError(null)
                      setSuccessMessage(null)
                    }}
                    className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                      mode === tab ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {tab === "signin" ? copy.tabs.signIn : copy.tabs.signUp}
                  </button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    {copy.labels.email}
                  </label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@flow.ai"
                  />
                </div>
                {!isSignIn && (
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      {copy.labels.displayName}
                    </label>
                    <Input
                      id="name"
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Flow Operator"
                    />
                  </div>
                )}
                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium">
                    {copy.labels.password}
                  </label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
                <ShinyButton type="submit" className="w-full" disabled={status === "loading"}>
                  {status === "loading" ? loadingLabel : buttonLabel}
                </ShinyButton>
              </form>

              <div className="mt-4 text-center text-sm text-muted-foreground">
                {helperText.label}{" "}
                <button onClick={switchMode} className="font-semibold text-primary">
                  {helperText.action}
                </button>
              </div>

              <div className="mt-6 min-h-[48px]">
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="rounded-xl border border-red-500/40 bg-red-500/15 p-3 text-sm text-red-200"
                    >
                      {error}
                    </motion.div>
                  )}
                  {!error && successMessage && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300"
                    >
                      {successMessage}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </CardContent>
          </Card>
        </ShineBorder>
      </div>
    </div>
  )
}
