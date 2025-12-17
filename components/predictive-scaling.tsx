"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const scalingData = [
  { hour: "0h", actual: 2, predicted: 2, threshold: 8 },
  { hour: "4h", predicted: 3, actual: 3, threshold: 8 },
  { hour: "8h", actual: 5, predicted: 6, threshold: 8 },
  { hour: "12h", actual: 8, predicted: 9, threshold: 8 },
  { hour: "16h", actual: 7, predicted: 7, threshold: 8 },
  { hour: "20h", actual: 4, predicted: 4, threshold: 8 },
  { hour: "24h", actual: 2, predicted: 3, threshold: 8 },
]

export default function PredictiveScaling() {
  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div>
        <h1
          className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          AI-Driven Predictive Scaling
        </h1>
        <p className="text-foreground/60">ML-powered traffic forecasting and automatic capacity management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-card to-card border border-primary/30 p-6 glow-primary">
          <h3 className="text-sm text-foreground/60 mb-2">Instances Active</h3>
          <p className="text-3xl font-bold text-primary">8</p>
          <p className="text-xs text-green-400 mt-2">Optimal load</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-accent/30 p-6 glow-accent">
          <h3 className="text-sm text-foreground/60 mb-2">Predicted Peak</h3>
          <p className="text-3xl font-bold text-accent">12</p>
          <p className="text-xs text-foreground/60 mt-2">At 14:00 UTC</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-secondary/30 p-6 glow-secondary">
          <h3 className="text-sm text-foreground/60 mb-2">Cost Savings</h3>
          <p className="text-3xl font-bold text-secondary">34%</p>
          <p className="text-xs text-green-400 mt-2">vs static scaling</p>
        </Card>
      </div>

      <Card className="bg-card border border-accent/30 p-6 glow-accent">
        <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          Traffic Prediction & Scaling
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={scalingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="hour" stroke="rgba(255,255,255,0.3)" />
            <YAxis stroke="rgba(255,255,255,0.3)" />
            <Tooltip contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid #684A83" }} />
            <Line type="monotone" dataKey="actual" stroke="#6B0B3D" strokeWidth={2} name="Actual" />
            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#00d9ff"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Predicted"
            />
            <Line
              type="monotone"
              dataKey="threshold"
              stroke="#ff6b6b"
              strokeWidth={2}
              strokeDasharray="3 3"
              name="Threshold"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border border-primary/30 p-6 glow-primary">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Scaling Rules
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-primary/10 border border-primary/30 rounded">
              <span className="text-sm font-bold text-foreground">Scale Up if CPU {">"} 75%</span>
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-primary/10 border border-primary/30 rounded">
              <span className="text-sm font-bold text-foreground">Scale Down if CPU {"<"} 25%</span>
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">Active</span>
            </div>
          </div>
        </Card>

        <Card className="bg-card border border-accent/30 p-6 glow-accent">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            ML Model Performance
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-foreground/70">Accuracy</span>
                <span className="font-bold text-accent">94.2%</span>
              </div>
              <div className="w-full bg-border/30 rounded h-2">
                <div className="bg-accent h-2 rounded" style={{ width: "94.2%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-foreground/70">Precision</span>
                <span className="font-bold text-primary">91.8%</span>
              </div>
              <div className="w-full bg-border/30 rounded h-2">
                <div className="bg-primary h-2 rounded" style={{ width: "91.8%" }} />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
