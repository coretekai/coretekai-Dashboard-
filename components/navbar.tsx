"use client"

import { useState } from "react"
import { Search, LogOut, Menu, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"

interface NavbarProps {
  onMenuClick: () => void
  onLogout: () => void
  onNotificationClick?: () => void
}

export default function Navbar({ onMenuClick, onLogout, onNotificationClick }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Deployment Successful", time: "5 min ago", type: "success" },
    { id: 2, title: "CPU Alert on prod-server-01", time: "12 min ago", type: "warning" },
    { id: 3, title: "Database backup completed", time: "1 hour ago", type: "info" },
  ])
  const [showNotifications, setShowNotifications] = useState(false)
  const { user } = useAuth()

  const allSearchItems = [
    { name: "Production Deployment", category: "Deployment" },
    { name: "Pipeline Status", category: "Pipeline" },
    { name: "Container Logs", category: "Logs" },
    { name: "Resource Monitoring", category: "Monitoring" },
    { name: "Recent Failures", category: "Alerts" },
    { name: "Database Backup", category: "Database" },
    { name: "API Performance", category: "Analytics" },
    { name: "Security Scan", category: "Security" },
  ]

  const filteredResults = allSearchItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <nav className="border-b border-accent/30 bg-card sticky top-0 z-20 glow-accent">
      <div className="px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onMenuClick} className="lg:hidden text-foreground/60 hover:text-accent transition-smooth">
            <Menu size={24} />
          </button>

          <div className="relative hidden md:flex items-center flex-1 max-w-md">
            <Search size={18} className="absolute left-3 text-accent/60" />
            <Input
              type="text"
              placeholder="Search deployments, logs, alerts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-input border-accent/30 text-foreground placeholder:text-foreground/40 focus:border-accent"
            />
            {searchQuery && filteredResults.length > 0 && (
              <div className="absolute top-full mt-2 left-0 right-0 bg-card border border-accent/30 rounded-lg shadow-lg z-10 glow-accent max-h-64 overflow-y-auto">
                {filteredResults.map((result) => (
                  <div
                    key={result.name}
                    className="px-4 py-3 hover:bg-accent/10 cursor-pointer text-sm transition-smooth border-b border-accent/10 last:border-b-0"
                  >
                    <p className="font-semibold text-foreground">{result.name}</p>
                    <p className="text-xs text-accent/60">{result.category}</p>
                  </div>
                ))}
              </div>
            )}
            {searchQuery && filteredResults.length === 0 && (
              <div className="absolute top-full mt-2 left-0 right-0 bg-card border border-accent/30 rounded-lg shadow-lg z-10 p-4 text-center text-sm text-foreground/60">
                No results found
              </div>
            )}
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="text-foreground/60 hover:text-accent transition-smooth relative"
            >
              <Bell size={20} />
              {notifications.length > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full animate-pulse"></span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-card border border-accent/30 rounded-lg shadow-lg z-20 glow-accent">
                <div className="p-4 border-b border-accent/20">
                  <h3 className="font-bold text-foreground flex items-center gap-2">
                    <Bell size={16} className="text-accent" />
                    Notifications
                  </h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-4 py-3 border-b border-accent/10 last:border-b-0 hover:bg-accent/5 transition-smooth ${
                        notif.type === "success"
                          ? "bg-green-500/5"
                          : notif.type === "warning"
                            ? "bg-yellow-500/5"
                            : "bg-blue-500/5"
                      }`}
                    >
                      <p className="text-sm font-semibold text-foreground">{notif.title}</p>
                      <p className="text-xs text-foreground/50 mt-1">{notif.time}</p>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-accent/20 text-center">
                  <button className="text-xs text-accent hover:text-accent-light transition-colors">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="h-8 w-px bg-accent/30"></div>
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              {user?.email?.split("@")[0] || "User"}
            </p>
            <p className="text-xs text-foreground/60">DevOps Engineer</p>
          </div>
          <Button
            onClick={onLogout}
            className="bg-destructive hover:bg-destructive/90 text-white font-bold transition-smooth"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <LogOut size={16} />
          </Button>
        </div>
      </div>
    </nav>
  )
}
