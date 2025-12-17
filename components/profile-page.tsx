"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { Bell, Lock, Shield, Mail } from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    name: "DevOps Engineer",
    email: user?.email || "",
    role: "Senior Infrastructure Engineer",
  })

  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    slack: true,
  })

  const [twoFa, setTwoFa] = useState(false)

  const handleToggle = (key: string) => {
    setNotifications({ ...notifications, [key]: !notifications[key] })
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1
          className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Profile Settings
        </h1>
        <p className="text-foreground/60">Manage your account, preferences, and security</p>
      </div>

      {/* Account Information */}
      <Card className="bg-card border border-primary/30 p-6 glow-primary">
        <h3
          className="text-lg font-bold mb-6 text-foreground flex items-center gap-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          <Shield size={20} className="text-primary" />
          Account Information
        </h3>
        <div className="space-y-4">
          <div>
            <label
              className="text-sm font-bold text-foreground/90 mb-2 block"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              Full Name
            </label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-input border-primary/30 text-foreground focus:border-primary"
            />
          </div>
          <div>
            <label
              className="text-sm font-bold text-foreground/90 mb-2 block"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              Email Address
            </label>
            <Input
              type="email"
              value={formData.email}
              disabled
              className="bg-input border-accent/20 text-foreground/60"
            />
          </div>
          <div>
            <label
              className="text-sm font-bold text-foreground/90 mb-2 block"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              Role
            </label>
            <Input
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="bg-input border-primary/30 text-foreground focus:border-primary"
            />
          </div>
          <Button
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white font-bold transition-smooth glow-primary"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Save Changes
          </Button>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="bg-card border border-accent/30 p-6 glow-accent">
        <h3
          className="text-lg font-bold mb-6 text-foreground flex items-center gap-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          <Bell size={20} className="text-accent" />
          Notification Preferences
        </h3>
        <div className="space-y-3">
          {Object.entries(notifications).map(([key, value]) => (
            <div
              key={key}
              className="flex items-center justify-between p-4 bg-accent/5 rounded-lg border border-accent/30 hover:bg-accent/10 transition-smooth"
            >
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-accent/60" />
                <label
                  className="text-sm font-bold text-foreground capitalize"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  {key} Notifications
                </label>
              </div>
              <button
                onClick={() => handleToggle(key)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  value ? "bg-gradient-to-r from-primary to-accent" : "bg-border/50"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    value ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Security */}
      <Card className="bg-card border border-secondary/30 p-6 glow-secondary">
        <h3
          className="text-lg font-bold mb-6 text-foreground flex items-center gap-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          <Lock size={20} className="text-secondary" />
          Security & Privacy
        </h3>
        <div className="space-y-3">
          <Button
            className="w-full bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-white font-bold transition-smooth glow-secondary justify-center"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <Lock size={16} className="mr-2" />
            Change Password
          </Button>
          <div className="flex items-center justify-between p-4 bg-secondary/5 rounded-lg border border-secondary/30 hover:bg-secondary/10 transition-smooth">
            <div>
              <p className="text-sm font-bold text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                Two-Factor Authentication
              </p>
              <p className="text-xs text-foreground/60 mt-1">Add an extra layer of security</p>
            </div>
            <button
              onClick={() => setTwoFa(!twoFa)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                twoFa ? "bg-gradient-to-r from-primary to-accent" : "bg-border/50"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  twoFa ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
