"use client";

import { MessageSquare, Code2, Database, Cloud, Layout, Zap, Play, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export const IntegrationsSection = () => {
  return (
    <section id="solutions" className="py-24 md:py-32 w-full bg-transparent relative z-20 border-t border-zinc-900 scroll-mt-24 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Unified Section Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-xs font-semibold text-amber-500 tracking-wide">⚡ NATIVE EVENT ORCHESTRATION</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-tight">
            Automate Cross-Platform <br className="hidden md:block" /> Workflows in Real Time
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl">
            Trigger instant downstream actions across your projects, CRM, and team chat powered by Kafka event streams.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left (5 Cols) — Ecosystem & Active Connectors */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-medium text-foreground">
                Bi-directional Sync Ecosystem
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                Connect your mission-critical tools with one click. NexusOps listens to webhooks and database events to keep every platform in perfect sync.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: "Slack", icon: MessageSquare },
                { name: "GitHub", icon: Code2 },
                { name: "Salesforce", icon: Cloud },
                { name: "AWS", icon: Cloud },
                { name: "Jira", icon: Layout },
                { name: "MongoDB", icon: Database },
              ].map((Integration, i) => (
                <div 
                  key={i} 
                  className="flex items-center gap-3 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md hover:border-amber-500/40 hover:bg-zinc-900/90 transition-all duration-300 group cursor-pointer"
                >
                  <div className="p-2 rounded-lg bg-zinc-800/50 group-hover:bg-amber-500/10 transition-colors">
                    <Integration.icon className="w-5 h-5 text-zinc-400 group-hover:text-amber-500 transition-colors" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-zinc-200">{Integration.name}</span>
                    <span className="text-[10px] text-emerald-500 font-medium flex items-center gap-1 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Connected
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right (7 Cols) — Interactive Visual Automation Pipeline */}
          <div className="lg:col-span-7 relative lg:pl-8">
            <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/10 to-emerald-500/10 blur-3xl opacity-30 rounded-[3rem]"></div>
            
            <div className="relative bg-black/70 border border-zinc-800 backdrop-blur-xl rounded-2xl shadow-2xl shadow-amber-500/5 overflow-hidden">
              
              {/* Terminal Header */}
              <div className="flex items-center px-4 py-3 border-b border-zinc-800/80 bg-zinc-900/40">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="mx-auto text-xs font-mono text-zinc-500">
                  Pipeline Engine — deal_won.orchestration.ts
                </div>
              </div>

              {/* Pipeline Nodes */}
              <div className="p-5 md:p-6 relative">
                
                {/* Step 1: Trigger */}
                <div className="relative z-10 flex gap-4 md:gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 md:w-10 md:h-10 shrink-0 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                      <Zap className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400 fill-emerald-400/20" />
                    </div>
                    {/* Animated Line */}
                    <div className="w-0 border-l-2 border-dashed border-zinc-700 h-8 md:h-10 my-1 relative">
                      <div className="absolute -left-[2px] top-1/4 w-[2px] h-1/2 bg-gradient-to-b from-transparent via-emerald-400 to-transparent animate-pulse opacity-70"></div>
                    </div>
                  </div>
                  <div className="flex-1 pt-0.5 pb-2">
                    <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-xl p-3 hover:border-emerald-500/30 transition-colors">
                      <div className="inline-block px-2 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-semibold mb-2 tracking-wide">
                        TRIGGER
                      </div>
                      <p className="text-sm text-zinc-300">
                        <span className="text-zinc-500 font-mono text-xs mr-1">WHEN</span> Deal = <span className="text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded border border-emerald-400/20 ml-1">Won</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 2: Action 1 */}
                <div className="relative z-10 flex gap-4 md:gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 md:w-10 md:h-10 shrink-0 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                      <Layout className="w-3.5 h-3.5 md:w-4 md:h-4 text-amber-400" />
                    </div>
                    {/* Animated Line */}
                    <div className="w-0 border-l-2 border-dashed border-zinc-700 h-8 md:h-10 my-1 relative">
                      <div className="absolute -left-[2px] top-1/4 w-[2px] h-1/2 bg-gradient-to-b from-transparent via-amber-400 to-transparent animate-pulse opacity-70" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                  <div className="flex-1 pt-0.5 pb-2">
                    <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-xl p-3 hover:border-amber-500/30 transition-colors">
                      <div className="inline-block px-2 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-semibold mb-2 tracking-wide">
                        ACTION
                      </div>
                      <p className="text-sm text-zinc-300">
                        <span className="text-zinc-500 font-mono text-xs mr-1">THEN</span> Create Project
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 3: Action 2 */}
                <div className="relative z-10 flex gap-4 md:gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 md:w-10 md:h-10 shrink-0 rounded-full bg-sky-500/10 border border-sky-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(14,165,233,0.2)]">
                      <Play className="w-3.5 h-3.5 md:w-4 md:h-4 text-sky-400 fill-sky-400/20" />
                    </div>
                    {/* Animated Line */}
                    <div className="w-0 border-l-2 border-dashed border-zinc-700 h-8 md:h-10 my-1 relative">
                      <div className="absolute -left-[2px] top-1/4 w-[2px] h-1/2 bg-gradient-to-b from-transparent via-sky-400 to-transparent animate-pulse opacity-70" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                  <div className="flex-1 pt-0.5 pb-2">
                    <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-xl p-3 hover:border-sky-500/30 transition-colors">
                      <div className="inline-block px-2 py-1 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-400 text-[10px] font-semibold mb-2 tracking-wide">
                        ACTION
                      </div>
                      <p className="text-sm text-zinc-300">
                        <span className="text-zinc-500 font-mono text-xs mr-1">AND</span> Create Tasks
                      </p>
                    </div>
                  </div>
                </div>

                {/* Step 4: Broadcast */}
                <div className="relative z-10 flex gap-4 md:gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 md:w-10 md:h-10 shrink-0 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                      <MessageCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-indigo-400 fill-indigo-400/20" />
                    </div>
                  </div>
                  <div className="flex-1 pt-0.5">
                    <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-xl p-3 hover:border-indigo-500/30 transition-colors">
                      <div className="inline-block px-2 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-semibold mb-2 tracking-wide">
                        BROADCAST
                      </div>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        <span className="text-zinc-500 font-mono text-xs mr-1">AND</span> Notify Team & Send Email
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
