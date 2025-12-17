"use client"

import type React from "react"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Loader2, CheckCircle2 } from "lucide-react"
import Image from "next/image"

export default function SignupPage() {
  const { signup, loading } = useAuth()
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const checkPasswordStrength = (password: string) => {
    let strength = 0
    if (password.length >= 8) strength++
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
    if (/\d/.test(password)) strength++
    if (/[^a-zA-Z\d]/.test(password)) strength++
    setPasswordStrength(strength)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (name === "password") checkPasswordStrength(value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!formData.name || !formData.email || !formData.password) {
      setError("All fields are required")
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    try {
      await signup(formData.email, formData.password, formData.name)
      setSuccess("Account created successfully! Redirecting...")
      setFormData({ name: "", email: "", password: "", confirmPassword: "" })
    } catch (err: any) {
      setError(err.message || "Failed to create account")
    }
  }

  const passwordStrengthLabel = ["Weak", "Fair", "Good", "Strong", "Very Strong"]
  const passwordStrengthColor = ["bg-destructive", "bg-orange-500", "bg-yellow-500", "bg-green-500", "bg-emerald-500"]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl opacity-20"></div>

      <Card className="w-full max-w-md bg-card/95 backdrop-blur-xl border border-accent/30 relative z-10 shadow-2xl">
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="w-50 h-24 mx-auto mb-4 relative">
              <Image src="/logo.svg" alt="CoreTekAI Logo" fill className="object-contain" priority />
            </div>
            <p className="text-sm text-foreground/70 font-medium">Join the DevOps Revolution</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-destructive/15 border border-destructive/40 text-destructive px-4 py-3 rounded-lg mb-4 text-sm font-medium animate-pulse">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="bg-secondary/15 border border-secondary/40 text-secondary px-4 py-3 rounded-lg mb-4 text-sm font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {success}
            </div>
          )}

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label
                className="text-sm font-semibold text-foreground/90 mb-2 block"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                Full Name
              </label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="bg-background border border-accent/30 text-foreground placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/30 h-11 rounded-lg transition-all"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label
                className="text-sm font-semibold text-foreground/90 mb-2 block"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                Email Address
              </label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="bg-background border border-accent/30 text-foreground placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/30 h-11 rounded-lg transition-all"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label
                className="text-sm font-semibold text-foreground/90 mb-2 block"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                Password
              </label>
              <Input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="bg-background border border-accent/30 text-foreground placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/30 h-11 rounded-lg transition-all"
                required
              />
              {formData.password && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className={`flex-1 h-1 rounded-full ${i < passwordStrength ? passwordStrengthColor[passwordStrength - 1] : "bg-foreground/10"}`}
                      ></div>
                    ))}
                  </div>
                  <p className="text-xs text-foreground/60">
                    {passwordStrengthLabel[passwordStrength - 1] || "Very Weak"} password
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                className="text-sm font-semibold text-foreground/90 mb-2 block"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                Confirm Password
              </label>
              <Input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="bg-background border border-accent/30 text-foreground placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/30 h-11 rounded-lg transition-all"
                required
              />
              {formData.confirmPassword && formData.password === formData.confirmPassword && (
                <p className="text-xs text-secondary mt-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Passwords match
                </p>
              )}
            </div>

            {/* Create Account Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-accent/50 text-white font-bold py-3 rounded-lg transition-all duration-300 h-11 mt-6"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          {/* Sign In Link */}
          <p className="text-center text-sm text-foreground/70 mt-6">
            Already have an account?{" "}
            <Link href="/" className="text-accent hover:text-accent/80 font-bold transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </Card>
    </div>
  )
}
