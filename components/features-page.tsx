"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Zap, BarChart3, AlertCircle, TrendingUp, GitBranch, Eye } from "lucide-react"

export default function FeaturesPage() {
  const [selectedFeature, setSelectedFeature] = useState(0)

  const features = [
    {
      icon: Zap,
      title: "AI-powered Deployment Automation",
      description:
        "Intelligent deployment workflows that learn from your patterns and optimize automatically. Deploy web and mobile apps with zero-touch automation.",
      details: [
        "Automated rollback on failures",
        "Intelligent canary deployments",
        "Multi-region deployment",
        "Zero-downtime updates",
      ],
    },
    {
      icon: GitBranch,
      title: "Continuous Integration & Testing",
      description:
        "Seamless CI/CD pipelines with automated testing, code quality analysis, and security scanning integrated into every deployment.",
      details: ["Parallel test execution", "Automated code reviews", "Security scanning", "Performance testing"],
    },
    {
      icon: Eye,
      title: "Real-time Application Monitoring",
      description:
        "Live visibility into your application performance with real-time dashboards, custom metrics, and instant alerts on anomalies.",
      details: ["Real-time metrics", "Custom dashboards", "Log aggregation", "Distributed tracing"],
    },
    {
      icon: TrendingUp,
      title: "AI-driven Predictive Scaling",
      description:
        "Machine learning models predict traffic patterns and automatically scale infrastructure before demand spikes occur.",
      details: ["Traffic prediction", "Auto-scaling", "Cost optimization", "Resource forecasting"],
    },
    {
      icon: AlertCircle,
      title: "Automated Alerts & Notifications",
      description:
        "Intelligent alerting system that learns your infrastructure patterns and only notifies on issues that matter.",
      details: ["Smart thresholds", "Multi-channel alerts", "Incident correlation", "Alert deduplication"],
    },
    {
      icon: BarChart3,
      title: "Analytics & DevOps Dashboard",
      description:
        "Comprehensive analytics platform giving you deep insights into deployments, performance, costs, and infrastructure health.",
      details: ["Deployment analytics", "Cost tracking", "Performance reports", "Custom metrics"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-accent/10 bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="text-white font-bold">C</span>
            </div>
            <span className="text-lg font-bold text-gradient">CoreTekAI</span>
          </div>
          <Button variant="outline" asChild>
            <a href="/dashboard">Back to Dashboard</a>
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Enterprise DevOps Features</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive AI-powered tools designed for modern DevOps teams to automate, monitor, and optimize their
            infrastructure
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            const isSelected = selectedFeature === idx
            return (
              <Card
                key={idx}
                className={`p-6 cursor-pointer transition-all border ${
                  isSelected
                    ? "border-accent bg-card/80 shadow-lg shadow-accent/20"
                    : "border-accent/20 hover:border-accent/40"
                }`}
                onClick={() => setSelectedFeature(idx)}
              >
                <Icon className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            )
          })}
        </div>

        {/* Feature Details */}
        <Card className="p-8 border-accent/20 bg-card/50">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
              {(() => {
                const Icon = features[selectedFeature].icon
                return <Icon className="w-12 h-12 text-accent" />
              })()}
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">{features[selectedFeature].title}</h2>
              <p className="text-muted-foreground mb-6">{features[selectedFeature].description}</p>
              <div className="grid grid-cols-2 gap-4">
                {features[selectedFeature].details.map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-sm">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
