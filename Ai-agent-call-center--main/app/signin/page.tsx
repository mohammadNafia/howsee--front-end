import { Suspense } from "react"
import { AuthScreen } from "@/components/auth/auth-screen"

function SignInContent() {
  return <AuthScreen initialMode="signin" />
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <SignInContent />
    </Suspense>
  )
}
