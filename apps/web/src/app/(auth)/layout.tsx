import { Logo } from "@/components/logo";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, ArrowLeft } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white lg:grid lg:grid-cols-2">
      {/* Left Column - Product Showcase & Social Proof */}
      <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden bg-zinc-950 border-r border-zinc-900">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-amber-500/20 via-black to-black opacity-50 z-0"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] z-0"></div>

        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="inline-block hover:opacity-80 transition-opacity">
            <Logo className="w-32 text-white" />
          </Link>
        </div>

        <div className="relative z-10 mt-16 max-w-lg">
          <div className="bg-black/40 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
             {/* Decorative glow */}
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl"></div>
             
             <div className="flex items-center gap-3 mb-4">
               <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                 <CheckCircle2 className="w-4 h-4 text-amber-500" />
               </div>
               <div>
                 <p className="text-sm font-medium text-zinc-200">Deal #4102 Won</p>
                 <p className="text-xs text-zinc-500">Sprint Project Auto-Provisioned</p>
               </div>
             </div>

             <div className="space-y-3">
                <div className="bg-zinc-900/80 rounded-lg p-3 border border-zinc-800 flex justify-between items-center opacity-60">
                   <div className="flex items-center gap-2">
                     <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                     <span className="text-sm">Setup API Routes</span>
                   </div>
                   <span className="text-xs text-zinc-500">Done</span>
                </div>
                <div className="bg-zinc-900/80 rounded-lg p-3 border border-zinc-800 flex justify-between items-center transform -translate-y-1">
                   <div className="flex items-center gap-2">
                     <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                     <span className="text-sm">Provision Workspace</span>
                   </div>
                   <span className="text-xs text-amber-500 font-medium">In Progress</span>
                </div>
             </div>
          </div>
        </div>

        <div className="relative z-10 mt-auto">
          <blockquote className="space-y-4">
            <p className="text-lg font-medium text-zinc-300 leading-snug">
              "NexusOps replaced 4 disconnected SaaS tools for our engineering and revenue teams on day one. The tenant isolation gives us enterprise peace of mind."
            </p>
            <footer className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                <span className="font-mono text-xs text-zinc-400">EJ</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-white flex items-center gap-1">
                  Elena Jenkins <ShieldCheck className="w-4 h-4 text-amber-500" />
                </p>
                <p className="text-xs text-zinc-500">VP of Engineering, Acme Corp</p>
              </div>
            </footer>
          </blockquote>

          <div className="flex items-center gap-6 mt-12 pt-6 border-t border-zinc-800/50">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-zinc-400 uppercase">Security</span>
              <span className="text-xs text-zinc-500">SOC2 Type II</span>
            </div>
            <div className="w-px h-6 bg-zinc-800/50"></div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-zinc-400 uppercase">Uptime</span>
              <span className="text-xs text-zinc-500">99.99% SLA</span>
            </div>
            <div className="w-px h-6 bg-zinc-800/50"></div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-zinc-400 uppercase">Encryption</span>
              <span className="text-xs text-zinc-500">End-to-End</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Auth Panel */}
      <div className="flex flex-col min-h-screen relative bg-black">
        {/* Mobile Header Background */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-black to-black opacity-50 z-0 lg:hidden"></div>
        
        <div className="p-6 relative z-10 flex items-center justify-between lg:justify-start">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to website
          </Link>
          <div className="lg:hidden">
            <Logo className="w-24 text-white" />
          </div>
        </div>
        
        <div className="flex-1 flex flex-col justify-center px-4 py-12 relative z-10">
          <div className="mx-auto w-full max-w-[400px]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
