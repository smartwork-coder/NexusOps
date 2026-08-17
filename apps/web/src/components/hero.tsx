"use client";

import Link from "next/link";
import { Pill } from "./pill";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <div id="hero" className="flex flex-col min-h-svh justify-center pt-32 pb-16 scroll-mt-24">
      <div className="text-center relative w-full px-4 max-w-5xl mx-auto flex flex-col items-center">
        <Pill className="mb-8">
          <span className="flex items-center gap-2 text-amber-500 font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
            NEXUSOPS ENTERPRISE V1.0
          </span>
        </Pill>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white text-balance leading-[1.1]">
          The Unified Operating System for <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-500 to-amber-700">Modern Engineering & Revenue Teams</span>
        </h1>
        <p className="text-base sm:text-lg text-zinc-400 text-balance mt-8 max-w-3xl mx-auto leading-relaxed">
          Stop switching between Jira, Salesforce, and Slack. NexusOps converges multi-tenant project management, sales pipelines, instant team communications, and real-time event analytics into one high-throughput workspace.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-12 w-full justify-center">
          <Link href="/register" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold py-3.5 px-8 rounded-full hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300 hover:scale-105">
            Start Free 14-Day Trial
          </Link>
          <Link href="/login" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 text-white font-medium py-3.5 px-8 rounded-full hover:bg-white/10 transition-all duration-300">
            Explore Live Sandbox
          </Link>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 w-full max-w-4xl flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl font-bold text-white tracking-tight">100%</span>
            <span className="text-sm text-zinc-500 font-medium uppercase tracking-widest">Tenant Isolation</span>
          </div>
          <div className="hidden md:block w-px h-12 bg-white/10"></div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl font-bold text-white tracking-tight">&lt;1ms</span>
            <span className="text-sm text-zinc-500 font-medium uppercase tracking-widest">Real-Time Sync</span>
          </div>
          <div className="hidden md:block w-px h-12 bg-white/10"></div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl font-bold text-white tracking-tight">Zero</span>
            <span className="text-sm text-zinc-500 font-medium uppercase tracking-widest">Event Bottlenecks</span>
          </div>
        </div>
      </div>
    </div>
  );
}
