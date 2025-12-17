"use client"

import { useState } from "react"
import { CheckCircle2, Play, Pause, Send, Loader2 } from "lucide-react"

export default function LiveDemoPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [chatMessages, setChatMessages] = useState([])
  const [userInput, setUserInput] = useState("")
  const [chatLoading, setChatLoading] = useState(false)

  const deploymentSteps = [
    {
      title: "Code Commit",
      description: "Developer pushes code to main branch",
      details: ["Feature branch merged", "Tests pass", "Code review approved"],
    },
    {
      title: "Build Artifacts",
      description: "Docker images created and compiled",
      details: ["Build Docker image", "Run unit tests", "Push to registry"],
    },
    {
      title: "Security Scan",
      description: "AI-powered vulnerability detection",
      details: ["SAST analysis", "Dependency check", "Container scan"],
    },
    {
      title: "Staging Deploy",
      description: "Deploy to staging environment",
      details: ["Deploy replicas", "Health checks", "Smoke tests"],
    },
    {
      title: "AI Validation",
      description: "ML models validate deployment",
      details: ["Performance metrics", "Error rate analysis", "Predict issues"],
    },
    {
      title: "Production Deploy",
      description: "Safe rollout to production",
      details: ["Canary deployment", "Monitor metrics", "Auto-rollback ready"],
    },
  ]

  const runDemo = () => {
    setIsRunning(true)
    let step = 0

    const interval = setInterval(() => {
      if (step < deploymentSteps.length) {
        setActiveStep(step)
        step++
      } else {
        setIsRunning(false)
        clearInterval(interval)
      }
    }, 2000)
  }

  const handleChatSubmit = async () => {
    if (!userInput.trim()) return

    const newMessage = { role: "user", content: userInput }
    const updatedMessages = [...chatMessages, newMessage]
    setChatMessages(updatedMessages)
    setUserInput("")
    setChatLoading(true)

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are a helpful DevOps and CI/CD expert assistant. Provide concise, practical advice about deployment pipelines, automation, Docker, Kubernetes, security scanning, and DevOps best practices. Keep responses under 100 words unless asked for detailed explanations.",
          messages: updatedMessages,
        }),
      })

      const data = await response.json()
      
      if (data.content && data.content[0]?.text) {
        setChatMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.content[0].text }
        ])
      } else {
        setChatMessages((prev) => [
          ...prev,
          { role: "assistant", content: "I apologize, but I couldn't generate a response. Please try again." }
        ])
      }
    } catch (error) {
      console.error("Chat error:", error)
      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I encountered an error. Please try again." }
      ])
    } finally {
      setChatLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleChatSubmit()
    }
  }

  return (
    <div style={{ fontFamily: "'Orbitron', sans-serif" }} className="p-6 space-y-6 max-w-5xl mx-auto min-h-screen" 
         style={{ backgroundColor: '#101519', fontFamily: "'Orbitron', sans-serif" }}>
      
      {/* Google Fonts Import */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&display=swap');
      `}</style>

      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2" 
            style={{ 
              background: 'linear-gradient(to right, #684A83, #A279AA)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
          CI/CD Pipeline Demo
        </h1>
        <p style={{ color: '#A279AA' }}>Watch AI-powered deployment automation in action</p>
      </div>

      {/* Hero Section */}
      <div className="rounded-lg p-8 shadow-lg" 
           style={{ 
             background: 'linear-gradient(to right, rgba(104, 74, 131, 0.2), rgba(162, 121, 170, 0.2))',
             border: '1px solid rgba(162, 121, 170, 0.5)',
             boxShadow: '0 0 20px rgba(162, 121, 170, 0.3)'
           }}>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2" 
              style={{ 
                background: 'linear-gradient(to right, #684A83, #A279AA)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
            Automated Deployment Pipeline
          </h2>
          <p className="mb-6" style={{ color: '#A279AA' }}>
            CoreTekAI orchestrates your entire DevOps workflow with intelligent automation and predictive analytics
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={runDemo}
              disabled={isRunning}
              className="font-bold px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg transition-all disabled:opacity-50"
              style={{ 
                background: 'linear-gradient(to right, #684A83, #A279AA)',
                color: 'white',
                boxShadow: '0 0 20px rgba(162, 121, 170, 0.4)'
              }}
            >
              {isRunning ? (
                <>
                  <Pause size={18} />
                  Demo Running...
                </>
              ) : (
                <>
                  <Play size={18} />
                  Start Demo
                </>
              )}
            </button>

            <button
              onClick={() => setShowChat(!showChat)}
              className="font-bold px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg transition-all"
              style={{ 
                background: 'linear-gradient(to right, #214823, #6B0B3D)',
                color: 'white',
                boxShadow: '0 0 20px rgba(107, 11, 61, 0.4)'
              }}
            >
              Ask AI Assistant
            </button>
          </div>
        </div>
      </div>

      {/* Deployment Flow */}
      <div className="space-y-4">
        {deploymentSteps.map((step, index) => (
          <div key={index} className="flex gap-4">
            {/* Timeline */}
            <div className="flex flex-col items-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300"
                style={{
                  background: index < activeStep 
                    ? 'linear-gradient(to right, #A279AA, #684A83)'
                    : index === activeStep
                      ? 'linear-gradient(to right, #6B0B3D, #A279AA)'
                      : '#1a1f24',
                  color: index <= activeStep ? 'white' : '#A279AA',
                  boxShadow: index === activeStep ? '0 0 20px rgba(162, 121, 170, 0.6)' : 'none',
                  animation: index === activeStep ? 'pulse 2s infinite' : 'none'
                }}
              >
                {index < activeStep ? <CheckCircle2 size={24} /> : index + 1}
              </div>
              {index < deploymentSteps.length - 1 && (
                <div
                  className="w-1 h-16 transition-colors duration-300"
                  style={{
                    background: index < activeStep 
                      ? 'linear-gradient(to bottom, #A279AA, #684A83)'
                      : 'rgba(162, 121, 170, 0.2)'
                  }}
                ></div>
              )}
            </div>

            {/* Content */}
            <div
              className="flex-1 rounded-lg transition-all duration-300"
              style={{
                background: index === activeStep
                  ? 'linear-gradient(to right, rgba(107, 11, 61, 0.2), rgba(162, 121, 170, 0.1))'
                  : index < activeStep
                    ? 'linear-gradient(to right, rgba(162, 121, 170, 0.1), rgba(104, 74, 131, 0.05))'
                    : '#1a1f24',
                border: index === activeStep 
                  ? '1px solid rgba(162, 121, 170, 0.5)'
                  : index < activeStep
                    ? '1px solid rgba(162, 121, 170, 0.3)'
                    : '1px solid rgba(162, 121, 170, 0.15)',
                boxShadow: index === activeStep ? '0 0 20px rgba(162, 121, 170, 0.3)' : 'none'
              }}
            >
              <div className="p-4">
                <h3 className="font-bold mb-1" style={{ color: '#A279AA' }}>{step.title}</h3>
                <p className="text-sm mb-3" style={{ color: '#8a8a8a' }}>{step.description}</p>
                <div className="flex flex-wrap gap-2">
                  {step.details.map((detail, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 rounded font-medium"
                      style={{
                        backgroundColor: 'rgba(162, 121, 170, 0.2)',
                        color: '#A279AA',
                        border: '1px solid rgba(162, 121, 170, 0.3)'
                      }}
                    >
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Statistics */}
      <div className="rounded-lg p-6 shadow-lg" 
           style={{ 
             backgroundColor: '#1a1f24',
             border: '1px solid rgba(33, 72, 35, 0.3)',
             boxShadow: '0 0 20px rgba(33, 72, 35, 0.2)'
           }}>
        <h3 className="text-lg font-bold mb-4" style={{ color: '#A279AA' }}>
          Automation Impact
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg text-center transition-all"
               style={{
                 background: 'linear-gradient(to bottom right, rgba(104, 74, 131, 0.2), rgba(104, 74, 131, 0.1))',
                 border: '1px solid rgba(104, 74, 131, 0.3)'
               }}>
            <p className="text-2xl font-bold" style={{ color: '#684A83' }}>85%</p>
            <p className="text-sm mt-1" style={{ color: '#8a8a8a' }}>Faster Deployments</p>
          </div>
          <div className="p-4 rounded-lg text-center transition-all"
               style={{
                 background: 'linear-gradient(to bottom right, rgba(162, 121, 170, 0.2), rgba(162, 121, 170, 0.1))',
                 border: '1px solid rgba(162, 121, 170, 0.3)'
               }}>
            <p className="text-2xl font-bold" style={{ color: '#A279AA' }}>99.9%</p>
            <p className="text-sm mt-1" style={{ color: '#8a8a8a' }}>Success Rate</p>
          </div>
          <div className="p-4 rounded-lg text-center transition-all"
               style={{
                 background: 'linear-gradient(to bottom right, rgba(33, 72, 35, 0.2), rgba(33, 72, 35, 0.1))',
                 border: '1px solid rgba(33, 72, 35, 0.3)'
               }}>
            <p className="text-2xl font-bold" style={{ color: '#214823' }}>50%</p>
            <p className="text-sm mt-1" style={{ color: '#8a8a8a' }}>Manual Work Reduced</p>
          </div>
        </div>
      </div>

      {/* Chat Window */}
      {showChat && (
        <div className="fixed bottom-6 right-6 w-96 max-w-sm h-96 rounded-lg flex flex-col z-50 shadow-2xl"
             style={{
               backgroundColor: '#1a1f24',
               border: '1px solid rgba(162, 121, 170, 0.5)',
               boxShadow: '0 0 30px rgba(162, 121, 170, 0.3)'
             }}>
          {/* Chat Header */}
          <div className="p-4 flex justify-between items-center"
               style={{
                 background: 'linear-gradient(to right, rgba(104, 74, 131, 0.2), rgba(162, 121, 170, 0.2))',
                 borderBottom: '1px solid rgba(162, 121, 170, 0.2)'
               }}>
            <h3 className="font-bold" style={{ color: '#A279AA' }}>AI Assistant</h3>
            <button onClick={() => setShowChat(false)} 
                    className="text-xl transition-colors"
                    style={{ color: '#8a8a8a' }}
                    onMouseEnter={(e) => e.target.style.color = '#A279AA'}
                    onMouseLeave={(e) => e.target.style.color = '#8a8a8a'}>
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.length === 0 ? (
              <div className="text-center text-sm mt-8" style={{ color: '#8a8a8a' }}>
                <p>Ask me anything about DevOps!</p>
              </div>
            ) : (
              chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className="max-w-xs px-3 py-2 rounded-lg text-sm"
                    style={{
                      background: msg.role === "user"
                        ? 'linear-gradient(to right, #684A83, #A279AA)'
                        : '#1a1f24',
                      color: msg.role === "user" ? 'white' : '#A279AA',
                      border: msg.role === "assistant" ? '1px solid rgba(162, 121, 170, 0.3)' : 'none'
                    }}
                  >
                    {msg.content}
                  </div>
                </div>
              ))
            )}
            {chatLoading && (
              <div className="flex justify-start">
                <div className="px-3 py-2 rounded-lg"
                     style={{
                       backgroundColor: '#1a1f24',
                       border: '1px solid rgba(162, 121, 170, 0.3)'
                     }}>
                  <Loader2 className="w-4 h-4 animate-spin" style={{ color: '#A279AA' }} />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4" style={{ borderTop: '1px solid rgba(162, 121, 170, 0.2)' }}>
            <div className="flex gap-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask a question..."
                className="flex-1 h-10 rounded-lg px-3 outline-none"
                style={{
                  backgroundColor: '#101519',
                  border: '1px solid rgba(162, 121, 170, 0.3)',
                  color: 'white',
                  fontFamily: "'Orbitron', sans-serif"
                }}
                disabled={chatLoading}
              />
              <button
                onClick={handleChatSubmit}
                disabled={chatLoading || !userInput.trim()}
                className="h-10 w-10 rounded-lg disabled:opacity-50 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(to right, #684A83, #A279AA)',
                  color: 'white'
                }}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}