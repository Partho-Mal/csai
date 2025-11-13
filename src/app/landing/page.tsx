"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Shield, Zap, Lock, TrendingUp, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export default function LandingPage() {
  const router = useRouter();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleMouseMove = (e: { clientX: any; clientY: any; }) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20" />
      
      {/* Gradient orbs */}
      <div 
        className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"
        style={{
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          transition: "transform 0.5s ease-out"
        }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"
        style={{
          transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px)`,
          transition: "transform 0.5s ease-out",
          animationDelay: "1s"
        }}
      />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="px-6 py-6 flex items-center justify-between max-w-7xl mx-auto w-full">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 focus:outline-none hover:opacity-80 transition"
        >
          <div className="p-2 bg-blue-500/10 rounded-lg backdrop-blur-sm border border-blue-500/20">
            <Shield className="w-6 h-6 text-blue-400" />
          </div>
          <span className="text-xl font-bold">CyberShield</span>
        </button>
          <Button 
            onClick={() => router.push("/login")}
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            Login
          </Button>
        </header>

        {/* Hero Section */}
        <main className="flex-1 flex items-center justify-center px-6 py-12">
          <div className={`max-w-6xl mx-auto text-center space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-300">AI-Powered Protection</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                Stop Fraud Before
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent animate-pulse">
                  It Starts
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Harness the power of AI to detect and prevent fraudulent transactions in real-time. 
                Protect your business with intelligent threat detection.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button 
                onClick={() => router.push("/signup")}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 group"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-slate-700 text-white hover:bg-white/5 px-8 py-6 text-lg rounded-xl backdrop-blur-sm"
              >
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
              <div className="space-y-1">
                <div className="text-3xl font-bold text-blue-400">99.9%</div>
                <div className="text-sm text-slate-400">Accuracy Rate</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-purple-400">&lt;100ms</div>
                <div className="text-sm text-slate-400">Response Time</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-blue-400">$50M+</div>
                <div className="text-sm text-slate-400">Fraud Prevented</div>
              </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 pt-12 max-w-4xl mx-auto">
              {[
                { icon: Zap, title: "Real-Time Detection", desc: "Instant fraud analysis on every transaction" },
                { icon: Lock, title: "Bank-Level Security", desc: "Enterprise-grade encryption and protection" },
                { icon: TrendingUp, title: "Smart Analytics", desc: "Deep insights into fraud patterns and trends" }
              ].map((feature, i) => (
                <div 
                  key={i}
                  className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:bg-slate-900/80 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-400">{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Social Proof */}
            <div className="pt-12 flex items-center justify-center gap-2 text-sm text-slate-400">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <span>Trusted by 500+ companies worldwide</span>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="px-6 py-6 text-center text-sm text-slate-500">
          <p>&copy; 2024 CyberShield. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}