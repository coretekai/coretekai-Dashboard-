"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, AlertTriangle, Bell } from "lucide-react"

export default function AlertsSystem() {
  const alerts = [
    { id: 1, title: "High CPU Usage", severity: "critical", message: "api-server-01 CPU at 92%", time: "2 min ago" },
    {
      id: 2,
      title: "Memory Threshold",
      severity: "warning",
      message: "database-prod-02 RAM at 78%",
      time: "5 min ago",
    },
    {
      id: 3,
      title: "Failed Deployment",
      severity: "critical",
      message: "Release-v2.1.0 rollback triggered",
      time: "12 min ago",
    },
    { id: 4, title: "Slow Response Time", severity: "warning", message: "API latency > 500ms", time: "15 min ago" },
  ]

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div>
        <h1
          className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Automated Alerts & Notifications
        </h1>
        <p className="text-foreground/60">Real-time incident detection and notification system</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-card to-card border border-red-500/30 p-6 glow-primary">
          <h3 className="text-sm text-foreground/60 mb-2">Critical Alerts</h3>
          <p className="text-3xl font-bold text-red-400">2</p>
          <p className="text-xs text-red-400 mt-2">Immediate action needed</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-yellow-500/30 p-6 glow-accent">
          <h3 className="text-sm text-foreground/60 mb-2">Warnings</h3>
          <p className="text-3xl font-bold text-yellow-400">2</p>
          <p className="text-xs text-yellow-400 mt-2">Monitor closely</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-secondary/30 p-6 glow-secondary">
          <h3 className="text-sm text-foreground/60 mb-2">Resolved Today</h3>
          <p className="text-3xl font-bold text-secondary">8</p>
          <p className="text-xs text-green-400 mt-2">Auto-remediated</p>
        </Card>
      </div>

      <Card className="bg-card border border-accent/30 p-6 glow-accent">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Active Alerts
          </h3>
          <Bell className="text-accent" size={24} />
        </div>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex items-start gap-3 p-4 rounded-lg border ${
                alert.severity === "critical"
                  ? "bg-red-500/5 border-red-500/30"
                  : "bg-yellow-500/5 border-yellow-500/30"
              }`}
            >
              <div className="mt-1">
                {alert.severity === "critical" ? (
                  <AlertCircle className="text-red-400" size={20} />
                ) : (
                  <AlertTriangle className="text-yellow-400" size={20} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4
                  className={`font-bold text-sm ${alert.severity === "critical" ? "text-red-400" : "text-yellow-400"}`}
                >
                  {alert.title}
                </h4>
                <p className="text-sm text-foreground/70 mt-1">{alert.message}</p>
                <p className="text-xs text-foreground/50 mt-2">{alert.time}</p>
              </div>
              <Button className="text-xs h-8 bg-transparent" variant="outline">
                Acknowledge
              </Button>
            </div>
          ))}
        </div>
      </Card>

      <Card className="bg-card border border-primary/30 p-6 glow-primary">
        <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          Notification Preferences
        </h3>
        <div className="space-y-3">
          {["Critical Alerts (Immediate)", "Warnings (Every 5 min)", "Info Messages (Daily)"].map((pref, i) => (
            <label key={i} className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-sm text-foreground">{pref}</span>
            </label>
          ))}
        </div>
      </Card>
    </div>
  )
}
