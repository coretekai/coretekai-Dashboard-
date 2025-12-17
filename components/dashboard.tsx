"use client"

import { useState } from "react"
import { auth } from "@/lib/firebase"
import { signOut } from "firebase/auth"
import Sidebar from "./sidebar"
import Navbar from "./navbar"
import DashboardContent from "./dashboard-content"
import ProfilePage from "./profile-page"
import LiveDemoPage from "./live-demo-page"
import DeploymentAutomation from "./deployment-automation"
import CICDWorkflows from "./cicd-workflows"
import PerformanceMonitoring from "./performance-monitoring"
import PredictiveScaling from "./predictive-scaling"
import AlertsSystem from "./alerts-system"
import AnalyticsDashboard from "./analytics-dashboard"

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentPage, setCurrentPage] = useState("dashboard")

  const handleLogout = async () => {
    await signOut(auth)
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} onLogout={handleLogout} />
        <main className="flex-1 overflow-auto bg-background">
          {currentPage === "dashboard" && <DashboardContent />}
          {currentPage === "demo" && <LiveDemoPage />}
          {currentPage === "profile" && <ProfilePage />}
          {currentPage === "deployment" && <DeploymentAutomation />}
          {currentPage === "cicd" && <CICDWorkflows />}
          {currentPage === "monitoring" && <PerformanceMonitoring />}
          {currentPage === "scaling" && <PredictiveScaling />}
          {currentPage === "alerts" && <AlertsSystem />}
          {currentPage === "analytics" && <AnalyticsDashboard />}
        </main>
      </div>
    </div>
  )
}
