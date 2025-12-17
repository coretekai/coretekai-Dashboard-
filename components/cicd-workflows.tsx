"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GitBranch, CheckCircle2, Code2, Zap } from "lucide-react"

export default function CICDWorkflows() {
  const workflows = [
    {
      name: "Main Branch Pipeline",
      status: "Running",
      steps: ["Unit Tests", "Integration Tests", "Build", "Deploy Staging", "Smoke Tests"],
      currentStep: 2,
    },
    {
      name: "Feature Branch #234",
      status: "Completed",
      steps: ["Unit Tests", "Lint Check", "Build", "Preview Deploy"],
      currentStep: 4,
    },
    {
      name: "Release Pipeline v2.1.0",
      status: "Completed",
      steps: ["Version Bump", "Build", "Tests", "Security Scan", "Deploy Production"],
      currentStep: 5,
    },
  ]

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div>
        <h1
          className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Continuous Integration & Deployment
        </h1>
        <p className="text-foreground/60">Automated testing and deployment workflows</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-card to-card border border-primary/30 p-6 glow-primary">
          <h3 className="text-sm text-foreground/60 mb-2">Total Workflows</h3>
          <p className="text-3xl font-bold text-primary">1,234</p>
        </Card>
        <Card className="bg-gradient-to-br from-card to-card border border-accent/30 p-6 glow-accent">
          <h3 className="text-sm text-foreground/60 mb-2">Success Rate</h3>
          <p className="text-3xl font-bold text-accent">97.2%</p>
        </Card>
        <Card className="bg-gradient-to-br from-card to-card border border-secondary/30 p-6 glow-secondary">
          <h3 className="text-sm text-foreground/60 mb-2">Avg Duration</h3>
          <p className="text-3xl font-bold text-secondary">4m 32s</p>
        </Card>
      </div>

      <div className="space-y-4">
        {workflows.map((workflow, idx) => (
          <Card key={idx} className="bg-card border border-accent/30 p-6 glow-accent">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <GitBranch className="text-accent" size={24} />
                <div>
                  <h3 className="font-bold text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    {workflow.name}
                  </h3>
                  <p className="text-xs text-foreground/60">Triggered 2 hours ago</p>
                </div>
              </div>
              <span
                className={`text-xs font-bold px-3 py-1 rounded border ${
                  workflow.status === "Running"
                    ? "bg-blue-500/20 border-blue-500/50 text-blue-400"
                    : "bg-green-500/20 border-green-500/50 text-green-400"
                }`}
              >
                {workflow.status}
              </span>
            </div>
            <div className="flex justify-between items-center">
              {workflow.steps.map((step, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${
                      i < workflow.currentStep
                        ? "bg-green-500 text-white"
                        : i === workflow.currentStep
                          ? "bg-blue-500 text-white animate-pulse"
                          : "bg-border/30 text-foreground/60"
                    }`}
                  >
                    {i < workflow.currentStep ? <CheckCircle2 size={20} /> : i + 1}
                  </div>
                  <p className="text-xs text-center mt-2 text-foreground/60">{step}</p>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card className="bg-card border border-primary/30 p-6 glow-primary">
        <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Button
            className="bg-gradient-to-r from-primary to-primary/80 text-white font-bold hover:from-primary/90"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <Code2 size={18} className="mr-2" /> Trigger New Build
          </Button>
          <Button
            className="bg-gradient-to-r from-accent to-accent/80 text-white font-bold hover:from-accent/90"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <Zap size={18} className="mr-2" /> Run Test Suite
          </Button>
        </div>
      </Card>
    </div>
  )
}
