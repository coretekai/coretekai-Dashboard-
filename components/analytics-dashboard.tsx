"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BarChart,
  Bar,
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
import { Download, Filter } from "lucide-react"

const analyticsData = [
  { date: "Mon", deployments: 12, builds: 24, tests: 156 },
  { date: "Tue", deployments: 15, builds: 28, tests: 182 },
  { date: "Wed", deployments: 10, builds: 20, tests: 145 },
  { date: "Thu", deployments: 18, builds: 32, tests: 198 },
  { date: "Fri", deployments: 22, builds: 40, tests: 224 },
]

const regionData = [
  { name: "US", value: 45 },
  { name: "EU", value: 30 },
  { name: "ASIA", value: 20 },
  { name: "OTHER", value: 5 },
]

const colors = ["#6B0B3D", "#214823", "#684A83", "#A279AA"]

export default function AnalyticsDashboard() {
  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div>
        <h1
          className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Comprehensive Analytics Dashboard
        </h1>
        <p className="text-foreground/60">Detailed insights and performance metrics</p>
      </div>

      <div className="flex gap-2 mb-4">
        <Button
          className="bg-primary hover:bg-primary/90 text-white font-bold"
          size="sm"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          <Filter size={16} className="mr-2" /> Last 7 Days
        </Button>
        <Button
          className="bg-border/50 hover:bg-border text-foreground font-bold"
          size="sm"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Last 30 Days
        </Button>
        <Button
          className="ml-auto bg-accent hover:bg-accent/90 text-white font-bold"
          size="sm"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          <Download size={16} className="mr-2" /> Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-card to-card border border-primary/30 p-6 glow-primary">
          <h3 className="text-sm text-foreground/60 mb-2">Total Deployments</h3>
          <p className="text-2xl font-bold text-primary">77</p>
          <p className="text-xs text-green-400 mt-2">↑ 15% from last week</p>
        </Card>
        <Card className="bg-gradient-to-br from-card to-card border border-accent/30 p-6 glow-accent">
          <h3 className="text-sm text-foreground/60 mb-2">Build Executions</h3>
          <p className="text-2xl font-bold text-accent">144</p>
          <p className="text-xs text-green-400 mt-2">↑ 8% from last week</p>
        </Card>
        <Card className="bg-gradient-to-br from-card to-card border border-secondary/30 p-6 glow-secondary">
          <h3 className="text-sm text-foreground/60 mb-2">Tests Run</h3>
          <p className="text-2xl font-bold text-secondary">905</p>
          <p className="text-xs text-green-400 mt-2">99.2% pass rate</p>
        </Card>
        <Card className="bg-gradient-to-br from-card to-card border border-primary/30 p-6 glow-primary">
          <h3 className="text-sm text-foreground/60 mb-2">Avg Build Time</h3>
          <p className="text-2xl font-bold text-primary">3m 24s</p>
          <p className="text-xs text-green-400 mt-2">↓ 12% improvement</p>
        </Card>
      </div>

      <Card className="bg-card border border-accent/30 p-6 glow-accent">
        <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          Weekly Activity Trends
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" />
            <YAxis stroke="rgba(255,255,255,0.3)" />
            <Tooltip contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid #684A83" }} />
            <Legend />
            <Bar dataKey="deployments" fill="#6B0B3D" />
            <Bar dataKey="builds" fill="#00d9ff" />
            <Bar dataKey="tests" fill="#214823" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border border-primary/30 p-6 glow-primary">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Geographic Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={regionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {regionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="bg-card border border-accent/30 p-6 glow-accent">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Top Issues
          </h3>
          <div className="space-y-3">
            {[
              { issue: "Memory Leak in Service A", occurrences: 23 },
              { issue: "Timeout in API Endpoint", occurrences: 15 },
              { issue: "Database Connection Pool", occurrences: 12 },
            ].map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-center p-3 bg-accent/10 border border-accent/30 rounded"
              >
                <span className="text-sm text-foreground">{item.issue}</span>
                <span className="text-sm font-bold text-accent">{item.occurrences}x</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
