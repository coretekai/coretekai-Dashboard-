"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { auth } from "@/lib/firebase"
import { signInWithEmailAndPassword } from "firebase/auth"
import { Loader2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err: any) {
      setError(err.message || "Authentication failed")
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setLoading(true)
    setError("")
    try {
      const { signInWithPopup } = await import("firebase/auth")
      const { GoogleAuthProvider } = await import("firebase/auth")
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
    } catch (err: any) {
      setError(err.message || "Google sign-in failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-secondary/10 rounded-full blur-3xl opacity-20"></div>

      <Card className="w-full max-w-md bg-card/95 backdrop-blur-xl border border-accent/30 relative z-10 shadow-2xl">
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="w-40 h-24 mx-auto mb-4 relative">
              <Image src="/logo.svg" alt="CoreTekAI Logo" fill className="object-contain" priority />
            </div>
            <p className="text-sm text-foreground/70 font-medium">Enterprise DevOps Automation</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-destructive/15 border border-destructive/40 text-destructive px-4 py-3 rounded-lg mb-4 text-sm font-medium animate-pulse">
              {error}
            </div>
          )}

          {/* Sign In Form */}
          <form onSubmit={handleAuth} className="space-y-5">
            <div>
              <label
                className="text-sm font-semibold text-foreground/90 mb-2 block"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                Email Address
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="bg-background border border-accent/30 text-foreground placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/30 h-11 rounded-lg transition-all"
                required
              />
            </div>

            <div>
              <label
                className="text-sm font-semibold text-foreground/90 mb-2 block"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-background border border-accent/30 text-foreground placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/30 h-11 rounded-lg transition-all"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-accent/50 text-white font-bold py-3 rounded-lg transition-all duration-300 h-11"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-accent/20"></div>
            <span className="text-xs text-foreground/50">OR</span>
            <div className="flex-1 h-px bg-accent/20"></div>
          </div>

          {/* Google Sign In Button */}
          <Button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-foreground font-semibold py-3 rounded-lg transition-all duration-300 h-11 flex items-center justify-center gap-2"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.85 4.05-1.193 1.042-3.06 2.226-5.99 2.226-4.525 0-8.3-3.702-8.3-8.253 0-4.551 3.775-8.253 8.3-8.253 2.08 0 3.993.703 5.555 2.176l2.318-2.318C15.88 2.533 14.228 1.45 12.48 1.45 5.597 1.45 0 7.052 0 13.947s5.597 12.497 12.48 12.497c3.665 0 6.798-1.122 9.091-3.85 2.293-2.725 2.786-6.642 2.786-9.772v-1.13h-11.857z"
              />
            </svg>
            Continue with Google
          </Button>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-foreground/70 mt-6">
            Don't have an account?{" "}
            <Link href="/signup" className="text-accent hover:text-accent/80 font-bold transition-colors">
              Create Account
            </Link>
          </p>
        </div>
      </Card>
    </div>
  )
}
