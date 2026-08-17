"use client";

import { Area, AreaChart, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", arr: 4000 },
  { name: "Feb", arr: 5000 },
  { name: "Mar", arr: 6000 },
  { name: "Apr", arr: 7200 },
  { name: "May", arr: 9000 },
  { name: "Jun", arr: 11000 },
  { name: "Jul", arr: 14200 },
];

export const FeatureShowcaseSection = () => {
  return (
    <section id="features" className="w-full bg-transparent text-foreground py-24 md:py-32 relative z-20 scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Four Pillars. One Platform.
          </h2>
          <p className="text-zinc-400 md:text-lg leading-relaxed">
            A unified suite designed to replace your fragmented toolchain with high-performance, real-time modules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Card 1: Kanban */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="p-8 md:p-10 flex-1 relative z-10 flex flex-col">
              <h3 className="text-2xl font-bold text-white mb-3">Project Management</h3>
              <p className="text-zinc-400 leading-relaxed mb-8 flex-1">
                Lightning-fast Kanban boards with sub-millisecond sync. Drag-and-drop workflows that scale from small teams to enterprise fleets.
              </p>
              
              <div className="bg-black/50 border border-zinc-800 rounded-xl p-4 flex gap-4 h-48 overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10"></div>
                {['To Do', 'In Progress', 'Done'].map((col, i) => (
                  <div key={col} className="flex-1 bg-zinc-900/50 rounded-lg p-2 border border-zinc-800/50 flex flex-col gap-2 relative z-0">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{col}</span>
                    {i === 0 && (
                      <>
                        <div className="bg-zinc-800 p-2 rounded shadow border border-zinc-700/50">
                          <p className="text-[10px] text-white">Auth API</p>
                          <div className="w-4 h-1 bg-amber-500 rounded mt-1.5"></div>
                        </div>
                        <div className="bg-zinc-800 p-2 rounded shadow border border-zinc-700/50">
                          <p className="text-[10px] text-white">UI Components</p>
                        </div>
                      </>
                    )}
                    {i === 1 && (
                      <div className="bg-zinc-800 p-2 rounded shadow border-l-2 border-l-amber-500 border border-zinc-700/50">
                        <p className="text-[10px] text-white">Landing Page</p>
                        <div className="w-6 h-1 bg-blue-500 rounded mt-1.5"></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: CRM */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="p-8 md:p-10 flex-1 relative z-10 flex flex-col">
              <h3 className="text-2xl font-bold text-white mb-3">Revenue Pipeline</h3>
              <p className="text-zinc-400 leading-relaxed mb-8 flex-1">
                Visual CRM pipelines connected directly to your delivery boards. Move deals from won to delivered without losing context.
              </p>
              
              <div className="bg-black/50 border border-zinc-800 rounded-xl p-4 flex flex-col gap-2 h-48 overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10"></div>
                {[
                  { name: "Acme Corp", stage: "Proposal", value: "$45k", color: "bg-blue-500" },
                  { name: "Globex", stage: "Negotiation", value: "$120k", color: "bg-amber-500" },
                  { name: "Initech", stage: "Discovery", value: "$15k", color: "bg-zinc-400" },
                  { name: "Soylent", stage: "Won", value: "$85k", color: "bg-green-500" },
                ].map((deal, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-lg border border-zinc-800/50 bg-zinc-900/50 relative z-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full ${deal.color}`} />
                      <div className="flex flex-col">
                        <span className="text-[11px] font-medium text-white">{deal.name}</span>
                        <span className="text-[9px] text-zinc-500 uppercase">{deal.stage}</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-zinc-300">{deal.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: Chat */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="p-8 md:p-10 flex-1 relative z-10 flex flex-col">
              <h3 className="text-2xl font-bold text-white mb-3">Team Communications</h3>
              <p className="text-zinc-400 leading-relaxed mb-8 flex-1">
                Context-aware messaging tied to specific projects and deals. No more searching through endless channels for decision history.
              </p>
              
              <div className="bg-black/50 border border-zinc-800 rounded-xl p-4 flex flex-col gap-3 h-48 overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
                <div className="flex gap-3 relative z-0">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/30">
                    <span className="text-[9px] font-medium text-amber-500">EJ</span>
                  </div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-tl-sm p-2.5 px-3">
                    <p className="text-[11px] text-zinc-300">Just closed Acme Corp! Let's kick off the provisioning.</p>
                  </div>
                </div>
                <div className="flex gap-3 flex-row-reverse relative z-0">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 border border-blue-500/30">
                    <span className="text-[9px] font-medium text-blue-500">MR</span>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl rounded-tr-sm p-2.5 px-3">
                    <p className="text-[11px] text-amber-500 font-medium">On it. Auto-creating the sprint board now.</p>
                  </div>
                </div>
                <div className="flex gap-3 relative z-0 opacity-80">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/30">
                    <span className="text-[9px] font-medium text-purple-500">BOT</span>
                  </div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-tl-sm p-2.5 px-3">
                    <p className="text-[11px] text-zinc-400 italic">Project #4102 board has been provisioned.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Analytics */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="p-8 md:p-10 flex-1 relative z-10 flex flex-col">
              <h3 className="text-2xl font-bold text-white mb-3">Real-Time Analytics</h3>
              <p className="text-zinc-400 leading-relaxed mb-8 flex-1">
                Instant visibility into velocity, revenue growth, and team performance. Your entire organization's pulse in one dashboard.
              </p>
              
              <div className="bg-black/50 border border-zinc-800 rounded-xl p-4 flex flex-col h-48 overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 pointer-events-none"></div>
                <div className="flex-1 w-full min-h-0 relative z-0 pt-2 -ml-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorArrBento" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D9A01C" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#D9A01C" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="arr" stroke="#D9A01C" strokeWidth={2} fillOpacity={1} fill="url(#colorArrBento)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex justify-between items-end relative z-0 pl-2">
                  <div>
                    <span className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider block mb-0.5">ARR Growth</span>
                    <span className="text-lg font-bold text-white">$14.2M</span>
                  </div>
                  <span className="text-[10px] font-medium text-green-400 bg-green-400/10 px-2 py-0.5 rounded border border-green-400/20">+24% YoY</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
