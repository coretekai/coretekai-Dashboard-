"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Activity, TrendingUp, AlertTriangle } from "lucide-react"

const performanceData = [
  { time: "00:00", latency: 45, requests: 1200 },
  { time: "04:00", latency: 52, requests: 1450 },
  { time: "08:00", latency: 65, requests: 2100 },
  { time: "12:00", latency: 78, requests: 3200 },
  { time: "16:00", latency: 72, requests: 2800 },
  { time: "20:00", latency: 58, requests: 1900 },
  { time: "24:00", latency: 48, requests: 1350 },
]

export default function PerformanceMonitoring() {
  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div>
        <h1
          className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Real-time Performance Monitoring
        </h1>
        <p className="text-foreground/60">Live application performance metrics and health indicators</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-card to-card border border-primary/30 p-6 glow-primary">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm text-foreground/60">Avg Latency</h3>
            <Activity className="text-primary" size={20} />
          </div>
          <p className="text-2xl font-bold text-primary">62ms</p>
          <p className="text-xs text-green-400 mt-2">↓ 8% better</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-accent/30 p-6 glow-accent">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm text-foreground/60">Error Rate</h3>
            <AlertTriangle className="text-accent" size={20} />
          </div>
          <p className="text-2xl font-bold text-accent">0.23%</p>
          <p className="text-xs text-green-400 mt-2">Within SLA</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-secondary/30 p-6 glow-secondary">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm text-foreground/60">Uptime</h3>
            <TrendingUp className="text-secondary" size={20} />
          </div>
          <p className="text-2xl font-bold text-secondary">99.98%</p>
          <p className="text-xs text-green-400 mt-2">Last 30 days</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-primary/30 p-6 glow-primary">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm text-foreground/60">Requests/sec</h3>
            <Activity className="text-primary" size={20} />
          </div>
          <p className="text-2xl font-bold text-primary">2.4k</p>
          <p className="text-xs text-green-400 mt-2">Peak capacity</p>
        </Card>
      </div>

      <Card className="bg-card border border-accent/30 p-6 glow-accent">
        <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          Latency Trends
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" />
            <YAxis stroke="rgba(255,255,255,0.3)" />
            <Tooltip contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid #684A83" }} />
            <Line type="monotone" dataKey="latency" stroke="#6B0B3D" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="bg-card border border-primary/30 p-6 glow-primary">
        <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          Request Volume
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" />
            <YAxis stroke="rgba(255,255,255,0.3)" />
            <Tooltip contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid #6B0B3D" }} />
            <Area type="monotone" dataKey="requests" stroke="#6B0B3D" fill="#6B0B3D" opacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
