"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { AlertCircle, CheckCircle2, Zap, TrendingUp, Cpu, Sparkles } from "lucide-react"
import { generateDeploymentInsight } from "@/lib/groq-client"

const mockDeploymentData = [
  { time: "00:00", deployments: 4, errors: 1 },
  { time: "04:00", deployments: 8, errors: 2 },
  { time: "08:00", deployments: 12, errors: 1 },
  { time: "12:00", deployments: 15, errors: 3 },
  { time: "16:00", deployments: 18, errors: 2 },
  { time: "20:00", deployments: 22, errors: 1 },
  { time: "24:00", deployments: 26, errors: 2 },
]

const mockResourceData = [
  { time: "00:00", cpu: 35, memory: 45 },
  { time: "04:00", cpu: 42, memory: 52 },
  { time: "08:00", cpu: 55, memory: 61 },
  { time: "12:00", cpu: 68, memory: 72 },
  { time: "16:00", cpu: 75, memory: 78 },
  { time: "20:00", cpu: 62, memory: 68 },
  { time: "24:00", cpu: 48, memory: 54 },
]

const mockPipelineStatus = [
  { name: "Passed", value: 142, fill: "#214823" },
  { name: "Failed", value: 12, fill: "#ff3333" },
  { name: "Pending", value: 8, fill: "#A279AA" },
]

export default function DashboardContent() {
  const [liveMetrics, setLiveMetrics] = useState({
    activeDeployments: 3,
    successRate: 94.2,
    avgResponseTime: 245,
    cpuUsage: 68,
  })

  const [aiInsight, setAiInsight] = useState("")
  const [loadingInsight, setLoadingInsight] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics((prev) => ({
        activeDeployments: Math.floor(Math.random() * 5) + 1,
        successRate: Math.min(100, 90 + Math.random() * 10),
        avgResponseTime: Math.floor(200 + Math.random() * 100),
        cpuUsage: Math.floor(50 + Math.random() * 30),
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleGenerateInsight = async () => {
    setLoadingInsight(true)
    try {
      const deploymentData = `Active Deployments: ${liveMetrics.activeDeployments}, Success Rate: ${liveMetrics.successRate.toFixed(1)}%, Response Time: ${liveMetrics.avgResponseTime}ms, CPU Usage: ${liveMetrics.cpuUsage}%`
      const insight = await generateDeploymentInsight(deploymentData)
      setAiInsight(insight)
    } catch (error) {
      console.error("Error generating insight:", error)
      setAiInsight("Unable to generate AI insight at this time. Please try again later.")
    } finally {
      setLoadingInsight(false)
    }
  }

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1
          className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Dashboard Overview
        </h1>
        <p className="text-foreground/60 text-sm">
          Real-time infrastructure monitoring and AI-powered deployment automation
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-card to-card border border-primary/30 p-6 hover:border-primary transition-smooth glow-primary">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground/60 mb-2">Active Deployments</p>
              <p className="text-3xl font-bold text-primary">{liveMetrics.activeDeployments}</p>
            </div>
            <Zap className="text-primary/60" size={32} />
          </div>
          <p className="text-xs text-foreground/40 mt-3">+2 this hour</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-accent/30 p-6 hover:border-accent transition-smooth glow-accent">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground/60 mb-2">Success Rate</p>
              <p className="text-3xl font-bold text-accent">{liveMetrics.successRate.toFixed(1)}%</p>
            </div>
            <CheckCircle2 className="text-accent/60" size={32} />
          </div>
          <p className="text-xs text-foreground/40 mt-3">↑ 2.4% from yesterday</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-secondary/30 p-6 hover:border-secondary transition-smooth glow-secondary">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground/60 mb-2">Avg Response Time</p>
              <p className="text-3xl font-bold text-secondary">{liveMetrics.avgResponseTime}ms</p>
            </div>
            <TrendingUp className="text-secondary/60" size={32} />
          </div>
          <p className="text-xs text-foreground/40 mt-3">Optimal performance</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-primary/30 p-6 hover:border-primary transition-smooth glow-primary">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground/60 mb-2">CPU Usage</p>
              <p className="text-3xl font-bold text-primary">{liveMetrics.cpuUsage}%</p>
            </div>
            <Cpu className="text-primary/60" size={32} />
          </div>
          <p className="text-xs text-foreground/40 mt-3">Within threshold</p>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border border-accent/30 p-6 glow-accent">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Deployments & Errors
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockDeploymentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis stroke="rgba(255,255,255,0.3)" dataKey="time" style={{ fontSize: "12px" }} />
              <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid #684A83", borderRadius: "8px" }}
                labelStyle={{ color: "#fff" }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Line type="monotone" dataKey="deployments" stroke="#6B0B3D" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="errors" stroke="#ff3333" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="bg-card border border-primary/30 p-6 glow-primary">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Resource Utilization
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={mockResourceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis stroke="rgba(255,255,255,0.3)" dataKey="time" style={{ fontSize: "12px" }} />
              <YAxis stroke="rgba(255,255,255,0.3)" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid #6B0B3D", borderRadius: "8px" }}
                labelStyle={{ color: "#fff" }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Area type="monotone" dataKey="cpu" stackId="1" stroke="#6B0B3D" fill="#6B0B3D" opacity={0.3} />
              <Area type="monotone" dataKey="memory" stackId="1" stroke="#684A83" fill="#684A83" opacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* AI Insights Section */}
      <Card className="bg-card border border-accent/30 p-6 glow-accent">
        <div className="flex items-center justify-between mb-4">
          <h3
            className="text-lg font-bold text-foreground flex items-center gap-2"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <Sparkles className="text-accent" size={20} />
            AI-Powered Insights
          </h3>
          <Button
            onClick={handleGenerateInsight}
            disabled={loadingInsight}
            className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 text-white font-bold transition-smooth"
            size="sm"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            {loadingInsight ? "Analyzing..." : "Generate Insight"}
          </Button>
        </div>
        {aiInsight && (
          <div className="p-4 bg-accent/5 border border-accent/30 rounded-lg text-foreground/80 text-sm leading-relaxed">
            {aiInsight}
          </div>
        )}
        {!aiInsight && (
          <p className="text-foreground/60 text-sm italic">
            Click "Generate Insight" to get AI-powered recommendations based on your current metrics
          </p>
        )}
      </Card>

      {/* Pipeline Status & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-card border border-secondary/30 p-6 glow-secondary">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Pipeline Status
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={mockPipelineStatus}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {mockPipelineStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {mockPipelineStatus.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className="text-foreground/70">{item.name}</span>
                </div>
                <span className="font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-card border border-accent/30 p-6 lg:col-span-2 glow-accent">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Recent Activity
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-red-500/5 border border-red-500/30 rounded-lg">
              <AlertCircle className="text-red-400 mt-1 flex-shrink-0" size={20} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-red-400" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  Critical: Database CPU Spike
                </p>
                <p className="text-xs text-foreground/50">production-db-01 • 2 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-yellow-500/5 border border-yellow-500/30 rounded-lg">
              <AlertCircle className="text-yellow-400 mt-1 flex-shrink-0" size={20} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-yellow-400" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  Warning: Memory at 78%
                </p>
                <p className="text-xs text-foreground/50">api-server-03 • 5 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-500/5 border border-green-500/30 rounded-lg">
              <CheckCircle2 className="text-green-400 mt-1 flex-shrink-0" size={20} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-green-400" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  Deployment Successful
                </p>
                <p className="text-xs text-foreground/50">Release-v2.1.0 • 10 minutes ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-card border border-primary/30 p-6 glow-primary">
        <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Button
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white font-bold transition-smooth glow-primary"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Deploy to Production
          </Button>
          <Button
            className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 text-white font-bold transition-smooth glow-accent"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Auto-Scale Services
          </Button>
          <Button
            className="bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-white font-bold transition-smooth glow-secondary"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            View Logs
          </Button>
        </div>
      </Card>
    </div>
  )
}
