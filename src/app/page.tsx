"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Shield, Cpu, BarChart3 } from "lucide-react";
import type { ReactNode } from "react";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">

      {/* Background glows */}
      <div className="absolute -top-40 -left-32 h-[450px] w-[450px] rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-32 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Hero */}
        <section className="max-w-4xl mx-auto flex flex-col items-center text-center pt-28 pb-20 px-6 space-y-8">
          <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-200 to-cyan-200 bg-clip-text text-transparent">
            Advanced Fraud Detection for the Modern World
          </h1>

          <p className="text-slate-300 text-lg max-w-2xl">
            CyberShield uses AI powered security monitoring to help businesses
            identify fraud attempts and protect customers in real time.
          </p>

          <div className="flex gap-4 mt-4">
            <Button
              onClick={() => router.push("/login")}
              className="h-12 px-8 text-base font-medium bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 shadow-lg shadow-indigo-600/20"
            >
              Get Started
            </Button>

            <Button
              variant="secondary"
              onClick={() => router.push("/signup")}
              className="h-12 px-8 text-base border-white/20 bg-white/10 hover:bg-white/20 text-white"
            >
              Create Account
            </Button>
          </div>
        </section>

        {/* Features */}
        <section className="max-w-6xl mx-auto px-6 py-20 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold">
              Why{" "}
              <a
                href="/landing"
                className="bg-gradient-to-r from-indigo-200 to-cyan-200 bg-clip-text text-transparent hover:opacity-80 transition"
              >
                CyberShield
              </a>
            </h2>
            <p className="text-slate-400">
              Built for teams who need instant threat intelligence and continuous protection.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            <FeatureCard
              icon={<Shield className="h-8 w-8 text-indigo-300" />}
              title="Real Time Threat Detection"
              text="AI models scan activity continuously and detect abnormal behavior instantly."
            />
            <FeatureCard
              icon={<Cpu className="h-8 w-8 text-cyan-300" />}
              title="AI Powered Insights"
              text="Understand patterns with smart analytics that adapt automatically to new threats."
            />
            <FeatureCard
              icon={<BarChart3 className="h-8 w-8 text-purple-300" />}
              title="Advanced Reporting"
              text="Track alerts and system health with clear insights and visual dashboards."
            />
          </div>
        </section>

        {/* How it Works */}
        <section className="w-full bg-white/5 backdrop-blur-md py-20 border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 space-y-12 text-center">
            <h2 className="text-3xl font-bold">How it Works</h2>
            <div className="grid gap-12 md:grid-cols-3">
              <StepCard
                step="1"
                title="Monitor"
                text="System observes live data streams behind the scenes."
              />
              <StepCard
                step="2"
                title="Analyze"
                text="AI models detect anomalies using trained fraud patterns."
              />
              <StepCard
                step="3"
                title="Act"
                text="Alerts sent instantly so your team can respond quickly."
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-6xl mx-auto px-6 py-20 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold">Trusted by teams everywhere</h2>
            <p className="text-slate-400">
              CyberShield improves security posture and boosts response times.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <TestimonialCard
              name="Riya Sharma"
              text="CyberShield caught fraud attempts we never knew existed. Saved us thousands."
            />
            <TestimonialCard
              name="Arjun Patel"
              text="Setup was easy and the dashboard gives our team everything we need."
            />
            <TestimonialCard
              name="Sara Malik"
              text="The AI insights helped reduce false positives and improve customer trust."
            />
          </div>
        </section>

        {/* CTA */}
        <section className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 py-16 text-center mt-10">
          <h3 className="text-3xl font-semibold mb-4">
            Start protecting your platform today
          </h3>
          <Button
            onClick={() => router.push("/signup")}
            className="h-12 px-10 text-base font-medium bg-white text-slate-900 hover:bg-slate-200"
          >
            Create free account
          </Button>
        </section>

        {/* Footer */}
        <footer className="w-full py-8 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} CyberShield. All rights reserved.
        </footer>

      </div>
    </div>
  );
}

/* Typed reusable components */

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  text: string;
}

function FeatureCard({ icon, title, text }: FeatureCardProps) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-3">
      <div>{icon}</div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-slate-400">{text}</p>
    </div>
  );
}

interface StepCardProps {
  step: string;
  title: string;
  text: string;
}

function StepCard({ step, title, text }: StepCardProps) {
  return (
    <div className="space-y-3">
      <div className="text-4xl font-black text-indigo-300">{step}</div>
      <h4 className="font-semibold text-lg">{title}</h4>
      <p className="text-slate-400 text-sm">{text}</p>
    </div>
  );
}

interface TestimonialCardProps {
  name: string;
  text: string;
}

function TestimonialCard({ name, text }: TestimonialCardProps) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
      <p className="text-sm text-slate-300 italic">"{text}"</p>
      <p className="mt-4 font-semibold text-slate-200">{name}</p>
    </div>
  );
}
