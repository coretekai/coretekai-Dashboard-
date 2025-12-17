"use client";

import {
  LayoutDashboard,
  Settings,
  Zap,
  X,
  Rocket,
  GitBranch,
  Activity,
  TrendingUp,
  AlertCircle,
  BarChart3,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface SidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Sidebar({ open, setOpen, currentPage, setCurrentPage }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "demo", label: "Pipeline Demo", icon: Zap },
    { id: "profile", label: "Settings", icon: Settings },
  ];

  const featureItems = [
    { id: "deployment", label: "Deployment Automation", icon: Rocket },
    { id: "cicd", label: "CI/CD Workflows", icon: GitBranch },
    { id: "monitoring", label: "Performance Monitor", icon: Activity },
    { id: "scaling", label: "Predictive Scaling", icon: TrendingUp },
    { id: "alerts", label: "Alerts System", icon: AlertCircle },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 lg:hidden z-20" onClick={() => setOpen(false)}></div>}

      <aside
        className={`fixed lg:static top-0 left-0 h-full w-64 bg-card border-r border-accent/30 transition-transform duration-300 z-30 lg:z-0 flex flex-col glow-accent ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col items-center p-6 border-b border-accent/20">
          <button
            onClick={() => setOpen(false)}
            className="lg:hidden self-end text-foreground/60 hover:text-foreground transition-smooth mb-4"
          >
            <X size={24} />
          </button>
          
          <Link href="/" className="text-center w-full hover:opacity-80 transition-opacity">
            <div className="w-full h-24 mb-4 relative">
              <Image 
                src="/logo.svg" 
                alt="CoreTekAI Logo" 
                fill 
                className="object-contain" 
                priority 
              />
            </div>
            <p className="text-sm text-foreground/70 font-medium">Join the DevOps Revolution</p>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="mb-4">
            <p
              className="text-xs font-bold text-accent/70 uppercase tracking-widest px-2 mb-3"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              Main
            </p>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth text-sm font-bold ${
                    currentPage === item.id
                      ? "bg-gradient-to-r from-primary to-accent text-white glow-primary"
                      : "text-foreground/70 hover:text-foreground hover:bg-accent/10 border border-transparent hover:border-accent/30"
                  }`}
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-accent/20 pt-4">
            <p
              className="text-xs font-bold text-accent/70 uppercase tracking-widest px-2 mb-3"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              Platform Features
            </p>
            {featureItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth text-sm font-bold ${
                    currentPage === item.id
                      ? "bg-gradient-to-r from-primary to-accent text-white glow-primary"
                      : "text-foreground/70 hover:text-foreground hover:bg-accent/10 border border-transparent hover:border-accent/30"
                  }`}
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  <Icon size={18} />
                  <span className="text-xs">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-accent/20 space-y-2">
          <div className="px-4 py-3 bg-gradient-to-r from-primary/20 to-accent/20 border border-accent/30 rounded-lg text-center">
            <p className="text-xs font-bold text-accent" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              v2.1.0
            </p>
            <p className="text-xs text-foreground/60">Latest Release</p>
          </div>
        </div>
      </aside>
    </>
  );
}