"use client"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Zap, Play, CheckCircle2, Rocket, X, Send } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const deploymentHistory = [
  { time: "09:00", successful: 5, failed: 0 },
  { time: "10:00", successful: 8, failed: 1 },
  { time: "11:00", successful: 12, failed: 0 },
  { time: "12:00", successful: 10, failed: 1 },
  { time: "13:00", successful: 15, failed: 0 },
  { time: "14:00", successful: 18, failed: 1 },
]

export default function DeploymentAutomation() {
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getDeploymentContext = () => {
    return {
      totalDeployments: 2847,
      successRate: 98.5,
      avgDeployTime: "2.4m",
      recentTrend: "342 deployments this week",
      activeDeployments: [
        { name: "Production-API", status: "In Progress", progress: 75 },
        { name: "Web-Frontend", status: "Queued", progress: 0 },
        { name: "Mobile-Backend", status: "Completed", progress: 100 },
      ],
      deploymentHistory: deploymentHistory,
    }
  }

  const handleOpenChat = async () => {
    setChatOpen(true)
    if (messages.length === 0) {
      const context = getDeploymentContext()
      const initialMessage = {
        role: "assistant",
        content: `Hello! I'm your AI Deployment Optimization Assistant. I've analyzed your deployment dashboard and I can see:

📊 **Current Status:**
- Total Deployments: ${context.totalDeployments} (${context.recentTrend})
- Success Rate: ${context.successRate}%
- Average Deploy Time: ${context.avgDeployTime}

🚀 **Active Deployments:**
${context.activeDeployments.map(d => `- ${d.name}: ${d.status} (${d.progress}%)`).join('\n')}

I can help you with:
- Deployment optimization strategies
- Failure analysis and prevention
- Rollout strategy recommendations
- Performance improvements

What would you like to know about your deployments?`,
      }
      setMessages([initialMessage])
    }
  }

  const sendMessage = async () => {
    if (!inputMessage.trim() || loading) return

    const userMessage = { role: "user", content: inputMessage }
    setMessages(prev => [...prev, userMessage])
    setInputMessage("")
    setLoading(true)

    try {
      const context = getDeploymentContext()
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer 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",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: `You are an AI deployment optimization expert. You have access to the following deployment data: ${JSON.stringify(context)}. Provide helpful, actionable advice about deployment strategies, automation, and optimization. Be concise and practical.`,
            },
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: "user", content: inputMessage },
          ],
          temperature: 0.7,
          max_tokens: 1000,
        }),
      })

      const data = await response.json()
      const assistantMessage = {
        role: "assistant",
        content: data.choices[0].message.content,
      }
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage = {
        role: "assistant",
        content: "I apologize, but I'm having trouble connecting right now. Please try again.",
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div>
        <h1
          className="text-4xl font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text mb-2"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          AI-Powered Deployment Automation
        </h1>
        <p className="text-foreground/60">Intelligent deployment orchestration with zero-downtime rollouts</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-card to-card border border-primary/30 p-6 glow-primary">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              Total Deployments
            </h3>
            <Rocket className="text-primary" size={24} />
          </div>
          <p className="text-3xl font-bold text-primary">2,847</p>
          <p className="text-xs text-foreground/50 mt-2">↑ 342 this week</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-accent/30 p-6 glow-accent">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              Success Rate
            </h3>
            <CheckCircle2 className="text-accent" size={24} />
          </div>
          <p className="text-3xl font-bold text-accent">98.5%</p>
          <p className="text-xs text-foreground/50 mt-2">Highest reliability</p>
        </Card>

        <Card className="bg-gradient-to-br from-card to-card border border-secondary/30 p-6 glow-secondary">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              Avg Deploy Time
            </h3>
            <Zap className="text-secondary" size={24} />
          </div>
          <p className="text-3xl font-bold text-secondary">2.4m</p>
          <p className="text-xs text-foreground/50 mt-2">85% faster than manual</p>
        </Card>
      </div>

      <Card className="bg-card border border-accent/30 p-6 glow-accent">
        <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          Deployment Trends
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={deploymentHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" />
            <YAxis stroke="rgba(255,255,255,0.3)" />
            <Tooltip contentStyle={{ backgroundColor: "#1a1f2e", border: "1px solid #684A83" }} />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Bar dataKey="successful" stackId="a" fill="#6B0B3D" />
            <Bar dataKey="failed" stackId="a" fill="#ff3333" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border border-primary/30 p-6 glow-primary">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Active Deployments
          </h3>
          <div className="space-y-3">
            {[
              { name: "Production-API", status: "In Progress", progress: 75 },
              { name: "Web-Frontend", status: "Queued", progress: 0 },
              { name: "Mobile-Backend", status: "Completed", progress: 100 },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-bold">{item.name}</span>
                  <span className="text-foreground/60 text-xs">{item.status}</span>
                </div>
                <div className="w-full bg-border/30 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-card border border-accent/30 p-6 glow-accent">
          <h3 className="text-lg font-bold mb-4 text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            Rollout Strategies
          </h3>
          <div className="space-y-3">
            <Button
              className="w-full bg-gradient-to-r from-primary to-primary/80 text-white font-bold hover:from-primary/90"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <Play size={18} className="mr-2" /> Canary Release
            </Button>
            <Button
              className="w-full bg-gradient-to-r from-accent to-accent/80 text-white font-bold hover:from-accent/90"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <Play size={18} className="mr-2" /> Blue-Green Deploy
            </Button>
            <Button
              className="w-full bg-gradient-to-r from-secondary to-secondary/80 text-white font-bold hover:from-secondary/90"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <Play size={18} className="mr-2" /> Rolling Update
            </Button>
          </div>
        </Card>
      </div>

      <Card className="bg-card border border-accent/30 p-6 glow-accent">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            AI Deployment Optimization
          </h3>
          <Button
            onClick={handleOpenChat}
            className="bg-accent hover:bg-accent/90"
            size="sm"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Get Recommendations
          </Button>
        </div>
        <p className="text-foreground/60 italic">Click "Get Recommendations" to chat with AI about deployment strategies</p>
      </Card>

      {/* Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-3xl h-[600px] bg-card border-2 border-accent/50 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-accent/30">
              <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                AI Deployment Assistant
              </h3>
              <Button
                onClick={() => setChatOpen(false)}
                variant="ghost"
                size="sm"
                className="hover:bg-accent/20"
              >
                <X size={20} />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.role === "user"
                        ? "bg-accent text-white"
                        : "bg-card border border-primary/30 text-foreground"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-card border border-primary/30 rounded-lg p-3">
                    <p className="text-sm text-foreground/60">Analyzing...</p>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-accent/30">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about deployments, optimization, or strategies..."
                  className="flex-1 bg-card border border-primary/30 rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-accent"
                  disabled={loading}
                />
                <Button
                  onClick={sendMessage}
                  disabled={loading || !inputMessage.trim()}
                  className="bg-accent hover:bg-accent/90"
                  size="sm"
                >
                  <Send size={18} />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}