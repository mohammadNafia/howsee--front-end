import { Suspense } from "react"
import { AuthScreen } from "@/components/auth/auth-screen"

function SignUpContent() {
  return <AuthScreen initialMode="signup" />
}

export default function SignUpPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <SignUpContent />
    </Suspense>
  )
}
