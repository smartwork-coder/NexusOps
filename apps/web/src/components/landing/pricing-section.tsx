"use client";

import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 md:py-32 w-full bg-black relative z-20 scroll-mt-24 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Transparent Pricing for Modern Teams
          </h2>
          <p className="max-w-[700px] text-zinc-400 md:text-lg">
            Start free, then choose a plan that scales with your growth.
          </p>
          
          <div className="flex items-center gap-3 mt-8 bg-zinc-900/50 border border-zinc-800 p-1.5 rounded-full">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                !isAnnual ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                isAnnual ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              Annually <span className="text-[10px] bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded-full uppercase tracking-wider">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
          {/* Card 1: Free Trial */}
          <div className="flex flex-col rounded-3xl border border-zinc-800 bg-zinc-950 p-8 hover:border-zinc-700 transition-colors">
            <h3 className="text-xl font-bold text-white mb-2">Sandbox</h3>
            <div className="text-4xl font-bold text-white mb-2">$0<span className="text-lg text-zinc-500 font-medium">/mo</span></div>
            <p className="text-zinc-400 text-sm mb-8">Free 14-day trial. Up to 5 users.</p>
            <Link href="/register" className="w-full mb-8 h-12 flex items-center justify-center rounded-xl font-medium border border-zinc-700 hover:bg-zinc-800 text-white transition-colors">
              Start Free Trial
            </Link>
            <ul className="space-y-4 flex-1">
              {['Basic Kanban Boards', 'Standard CRM Pipeline', 'Team Chat (30d history)', 'Standard Support'].map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-600 shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Growth */}
          <div className="flex flex-col rounded-3xl border border-amber-500/50 bg-zinc-950 p-8 relative shadow-[0_0_50px_-12px_rgba(245,158,11,0.15)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-amber-500 to-amber-600 text-black px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
              Most Popular
            </div>
            <h3 className="text-xl font-bold text-amber-500 mb-2">Professional</h3>
            <div className="text-4xl font-bold text-white mb-2">
              ${isAnnual ? "29" : "39"}
              <span className="text-lg text-zinc-500 font-medium">/user/mo</span>
            </div>
            <p className="text-zinc-400 text-sm mb-8">Billed {isAnnual ? "annually" : "monthly"}</p>
            <Link href="/register" className="w-full mb-8 h-12 flex items-center justify-center rounded-xl font-bold bg-amber-500 hover:bg-amber-400 text-black transition-colors">
              Get Started
            </Link>
            <ul className="space-y-4 flex-1">
              {['Unlimited Agile Boards', 'Advanced CRM & Lead Scoring', 'Unlimited Team Chat History', 'Real-time Analytics', 'Limited Integrations'].map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 3: Enterprise */}
          <div className="flex flex-col rounded-3xl border border-zinc-800 bg-zinc-950 p-8 hover:border-zinc-700 transition-colors">
            <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
            <div className="text-4xl font-bold text-white mb-2">Custom</div>
            <p className="text-zinc-400 text-sm mb-8">Unlimited everything. Custom SLA.</p>
            <Link href="/#contact" className="w-full mb-8 h-12 flex items-center justify-center rounded-xl font-medium border border-zinc-700 hover:bg-zinc-800 text-white transition-colors">
              Contact Sales
            </Link>
            <ul className="space-y-4 flex-1">
              {['Everything in Professional', 'Dedicated Account Manager', 'Custom Automation Rules', 'Unlimited Integrations', '24/7 Priority Support'].map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="w-5 h-5 text-zinc-600 shrink-0" /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
