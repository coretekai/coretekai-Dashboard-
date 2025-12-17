"use client"

import { useAuth } from "@/lib/auth-context"
import LoginPage from "@/components/login-page"
import Dashboard from "@/components/dashboard"

export default function Home() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent mx-auto mb-4" />
          <p className="text-accent font-mono">Loading CoreTekAI...</p>
        </div>
      </div>
    )
  }

  return user ? <Dashboard /> : <LoginPage />
}
