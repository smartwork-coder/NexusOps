"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api";
import { Loader2, CheckCircle2, ArrowRight, X, ArrowLeft, TerminalSquare, Briefcase, Network, Globe } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveOrgId, setUserOrgs } from "@/store/slices/tenantSlice";
import { RootState } from "@/store";
import { generateSlug } from "@/lib/slugify";
import { motion, AnimatePresence, Variants } from "framer-motion";

const RESERVED_SLUGS = ['admin', 'api', 'app', 'billing', 'nexusops', 'support'];
const SLUG_REGEX = /^[a-z0-9-]+$/;

const ARCHETYPES = [
  {
    id: "engineering",
    title: "Engineering & Sprints",
    icon: TerminalSquare,
    description: "Plan sprints, track issues, and ship faster."
  },
  {
    id: "sales",
    title: "Sales & CRM Pipeline",
    icon: Briefcase,
    description: "Manage leads, deals, and customer relationships."
  },
  {
    id: "product_operations",
    title: "Product & Operations",
    icon: Network,
    description: "Coordinate product work and operational workflows."
  },
  {
    id: "full_suite",
    title: "Full Suite",
    icon: Globe,
    description: "Get the complete NexusOps workspace."
  }
];

export default function OrganizationOnboarding() {
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  
  const firstName = user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'there';

  // Global Onboarding State
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [isManuallyEdited, setIsManuallyEdited] = useState(false);
  const [slugStatus, setSlugStatus] = useState<"idle" | "checking" | "available" | "unavailable" | "invalid">("idle");
  const [invitedEmails, setInvitedEmails] = useState<string[]>([]);
  const [emailInput, setEmailInput] = useState("");
  const [archetype, setArchetype] = useState<string>("full_suite");
  const [plan, setPlan] = useState<"STARTER" | "GROWTH" | "ENTERPRISE">("STARTER");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Auto-generate slug from name
  useEffect(() => {
    if (name && !isManuallyEdited) {
      setSlug(generateSlug(name));
    }
  }, [name, isManuallyEdited]);

  // Debounced slug validation
  useEffect(() => {
    if (!slug) {
      setSlugStatus("idle");
      return;
    }

    setSlugStatus("checking");
    const timer = setTimeout(() => {
      if (!SLUG_REGEX.test(slug)) {
        setSlugStatus("invalid");
        return;
      }
      if (RESERVED_SLUGS.includes(slug)) {
        setSlugStatus("unavailable");
        return;
      }

      // Check DB via API
      apiClient.get(`/organizations/check-slug/${slug}`)
        .then((response) => {
          setSlugStatus(response.data.available ? "available" : "unavailable");
        })
        .catch(() => {
          setSlugStatus("unavailable");
        });
    }, 500);

    return () => clearTimeout(timer);
  }, [slug]);

  const handleEmailKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const email = emailInput.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email && emailRegex.test(email) && !invitedEmails.includes(email)) {
        setInvitedEmails([...invitedEmails, email]);
      }
      setEmailInput("");
    }
  };

  const removeEmail = (emailToRemove: string) => {
    setInvitedEmails(invitedEmails.filter(email => email !== emailToRemove));
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await apiClient.post("/organizations", { 
        name, 
        slug, 
        archetype,
        plan,
        invitedEmails
      });
      
      dispatch(setUserOrgs([response.data]));
      dispatch(setActiveOrgId(response.data.id));

      router.push(`/workspace/${response.data.slug}/dashboard`);
    } catch (error: any) {
      console.error("Failed to create organization", error);
      setErrorMsg(error.response?.data?.message || "Failed to initialize workspace. Please try again.");
      setIsSubmitting(false);
    }
  };

  const stepVariants: Variants = {
    initial: (direction: number) => ({ opacity: 0, x: direction > 0 ? 20 : -20 }),
    animate: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
    exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -20 : 20, transition: { duration: 0.2 } }),
  };

  // State for tracking direction of transition
  const [direction, setDirection] = useState(1);
  
  const goNext = () => { setDirection(1); setStep(s => Math.min(3, s + 1) as any); };
  const goBack = () => { setDirection(-1); setStep(s => Math.max(1, s - 1) as any); };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] w-full max-w-4xl mx-auto px-4 py-12 relative z-10 selection:bg-indigo-500/30 text-neutral-100">
      
      {/* Minimal Progress Indicator */}
      <div className="w-full max-w-2xl mb-12 flex flex-col items-center">
        <div className="flex items-center gap-3 sm:gap-16 relative">
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-neutral-800 -z-10 -translate-y-1/2 hidden sm:block" />
          {[1, 2, 3].map(i => (
            <div key={i} className="flex flex-col items-center gap-2 bg-[#08080a] px-2">
              <div className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${step === i ? 'bg-amber-500 border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.5)]' : step > i ? 'bg-white border-white' : 'border-neutral-700 bg-neutral-900'}`} />
              <span className={`text-[10px] font-bold uppercase tracking-widest hidden sm:block transition-colors duration-300 ${step === i ? 'text-amber-500' : step > i ? 'text-white' : 'text-neutral-600'}`}>
                {i === 1 ? 'Workspace' : i === 2 ? 'Workflow' : 'Plan'}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mb-10 w-full">
        {step === 1 && <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-2">Let's set up your workspace, {firstName}</h1>}
        {step === 2 && <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-2">Choose your workflow archetype</h1>}
        {step === 3 && <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-2">Select your enterprise plan</h1>}
        <p className="text-neutral-500 text-sm max-w-lg mx-auto">
          {step === 1 && "Start by claiming your unique organization URL."}
          {step === 2 && "We'll pre-configure your environment with optimal defaults."}
          {step === 3 && "You can always change this later."}
        </p>
      </div>

      <div className="w-full max-w-2xl relative">
        <AnimatePresence mode="wait" custom={direction}>
          {step === 1 && (
            <motion.div
              key="step1"
              custom={direction}
              variants={stepVariants}
              initial="initial" animate="animate" exit="exit"
              className="bg-[#08080a] border border-white/[0.08] shadow-2xl shadow-black/50 rounded-2xl p-6 sm:p-8 w-full backdrop-blur-xl relative overflow-hidden"
            >
              {/* Subtle inner highlight */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
              
              <div className="space-y-8 relative z-10">
                <div className="space-y-2">
                  <label htmlFor="orgName" className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">
                    Organization Name
                  </label>
                  <input
                    id="orgName"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Acme Corporation"
                    className="w-full h-14 px-4 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all text-white placeholder:text-neutral-600 text-lg shadow-inner"
                    autoFocus
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="slug" className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest">
                    Workspace URL
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-4 text-neutral-500 pointer-events-none select-none hidden sm:inline-block">
                      nexusops.com/
                    </span>
                    <input
                      id="slug"
                      type="text"
                      value={slug}
                      onChange={(e) => {
                        setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''));
                        setIsManuallyEdited(true);
                      }}
                      placeholder="acme-corporation"
                      className={`w-full h-14 pl-4 sm:pl-[120px] pr-28 rounded-xl bg-white/[0.03] border outline-none transition-all text-white placeholder:text-neutral-600 shadow-inner ${
                        slugStatus === "invalid" || slugStatus === "unavailable" 
                          ? "border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500" 
                          : slugStatus === "available"
                            ? "border-green-500/50 focus:border-green-500 focus:ring-1 focus:ring-green-500"
                            : "border-white/[0.08] focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50"
                      }`}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
                      {slugStatus === "checking" && <Loader2 className="w-5 h-5 animate-spin text-neutral-500" />}
                      {slugStatus === "available" && <div className="flex items-center gap-1.5 text-green-400 bg-green-400/10 px-2 py-1 rounded text-xs font-medium border border-green-400/20"><CheckCircle2 className="w-3.5 h-3.5" /> Available</div>}
                      {(slugStatus === "unavailable") && <div className="text-red-400 bg-red-400/10 px-2 py-1 rounded text-xs font-medium border border-red-400/20">Taken</div>}
                      {(slugStatus === "invalid") && <div className="text-red-400 bg-red-400/10 px-2 py-1 rounded text-xs font-medium border border-red-400/20">Invalid</div>}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest flex items-center justify-between">
                    <span>Invite Teammates</span>
                    <span className="text-neutral-600 font-normal normal-case">Optional</span>
                  </label>
                  <div className="w-full min-h-[3.5rem] p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] focus-within:border-amber-500/50 focus-within:ring-1 focus-within:ring-amber-500/50 transition-all flex flex-wrap gap-2 items-center shadow-inner">
                    <AnimatePresence>
                      {invitedEmails.map(email => (
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          key={email}
                          className="bg-neutral-800/80 text-neutral-200 text-sm px-3 py-1.5 rounded-md flex items-center gap-1 border border-neutral-700/50"
                        >
                          {email}
                          <button 
                            type="button" 
                            onClick={() => removeEmail(email)}
                            className="text-neutral-500 hover:text-red-400 transition-colors ml-1"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      onKeyDown={handleEmailKeyDown}
                      placeholder={invitedEmails.length === 0 ? "colleague@acme.com..." : ""}
                      className="flex-grow bg-transparent outline-none text-sm text-white placeholder:text-neutral-600 min-w-[200px] h-10 px-2"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={!name || slugStatus !== "available"}
                  className="w-full h-12 bg-white text-black hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium rounded-xl transition-all flex items-center justify-center gap-2 group"
                >
                  Continue <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              custom={direction}
              variants={stepVariants}
              initial="initial" animate="animate" exit="exit"
              className="w-full"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ARCHETYPES.map((arch) => {
                  const isSelected = archetype === arch.id;
                  const Icon = arch.icon;
                  return (
                    <button
                      key={arch.id}
                      onClick={() => setArchetype(arch.id)}
                      className={`text-left p-6 rounded-2xl border transition-all duration-200 relative overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                        isSelected 
                          ? 'bg-amber-500/10 border-amber-500/50 shadow-[0_0_24px_rgba(245,158,11,0.15)]' 
                          : 'bg-[#08080a] border-white/[0.08] hover:border-neutral-600 hover:bg-white/[0.02]'
                      }`}
                    >
                      {isSelected && <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />}
                      <Icon className={`w-8 h-8 mb-4 ${isSelected ? 'text-amber-500' : 'text-neutral-400'}`} />
                      <h3 className={`font-medium text-lg mb-1 ${isSelected ? 'text-white' : 'text-neutral-200'}`}>{arch.title}</h3>
                      <p className={`text-sm ${isSelected ? 'text-amber-200/70' : 'text-neutral-500'}`}>{arch.description}</p>
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  type="button"
                  onClick={goBack}
                  className="h-12 px-6 bg-[#08080a] border border-white/[0.08] text-white hover:bg-white/[0.04] font-medium rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="flex-grow h-12 bg-white text-black hover:bg-neutral-200 font-medium rounded-xl transition-all flex items-center justify-center gap-2 group"
                >
                  Continue <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              custom={direction}
              variants={stepVariants}
              initial="initial" animate="animate" exit="exit"
              className="w-full space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Free */}
                <button
                  onClick={() => setPlan("STARTER")}
                  className={`text-left p-6 rounded-2xl border transition-all duration-200 flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    plan === "STARTER" 
                      ? 'bg-indigo-500/10 border-indigo-500/50 shadow-[0_0_24px_rgba(99,102,241,0.15)]' 
                      : 'bg-[#08080a] border-white/[0.08] hover:border-neutral-600 hover:bg-white/[0.02]'
                  }`}
                >
                  <h3 className={`font-medium mb-1 ${plan === "STARTER" ? 'text-white' : 'text-neutral-400'}`}>Starter</h3>
                  <div className={`text-2xl font-bold mb-4 ${plan === "STARTER" ? 'text-white' : 'text-neutral-300'}`}>Free</div>
                  <ul className="space-y-2 mt-auto text-sm text-neutral-400">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 opacity-50" /> Up to 5 members</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 opacity-50" /> Core Kanban</li>
                  </ul>
                </button>

                {/* Pro */}
                <button
                  onClick={() => setPlan("GROWTH")}
                  className={`text-left p-6 rounded-2xl border transition-all duration-200 flex flex-col relative overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    plan === "GROWTH" 
                      ? 'bg-amber-500/10 border-amber-500/50 shadow-[0_0_24px_rgba(245,158,11,0.15)]' 
                      : 'bg-[#08080a] border-white/[0.08] hover:border-neutral-600 hover:bg-white/[0.02]'
                  }`}
                >
                  {plan === "GROWTH" && <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />}
                  <h3 className={`font-medium mb-1 ${plan === "GROWTH" ? 'text-white' : 'text-neutral-400'}`}>Growth</h3>
                  <div className={`text-2xl font-bold mb-4 ${plan === "GROWTH" ? 'text-amber-500' : 'text-neutral-300'}`}>$49<span className="text-sm font-normal opacity-50">/mo</span></div>
                  <ul className="space-y-2 mt-auto text-sm text-neutral-400 relative z-10">
                    <li className="flex items-center gap-2"><CheckCircle2 className={`w-3.5 h-3.5 ${plan === "GROWTH" ? "text-amber-500" : "opacity-50"}`} /> Unlimited members</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className={`w-3.5 h-3.5 ${plan === "GROWTH" ? "text-amber-500" : "opacity-50"}`} /> Analytics</li>
                  </ul>
                </button>

                {/* Enterprise */}
                <button
                  onClick={() => setPlan("ENTERPRISE")}
                  className={`text-left p-6 rounded-2xl border transition-all duration-200 flex flex-col outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    plan === "ENTERPRISE" 
                      ? 'bg-purple-500/10 border-purple-500/50 shadow-[0_0_24px_rgba(168,85,247,0.15)]' 
                      : 'bg-[#08080a] border-white/[0.08] hover:border-neutral-600 hover:bg-white/[0.02]'
                  }`}
                >
                  <h3 className={`font-medium mb-1 ${plan === "ENTERPRISE" ? 'text-white' : 'text-neutral-400'}`}>Enterprise</h3>
                  <div className={`text-2xl font-bold mb-4 ${plan === "ENTERPRISE" ? 'text-purple-400' : 'text-neutral-300'}`}>Custom</div>
                  <ul className="space-y-2 mt-auto text-sm text-neutral-400">
                    <li className="flex items-center gap-2"><CheckCircle2 className={`w-3.5 h-3.5 ${plan === "ENTERPRISE" ? "text-purple-400" : "opacity-50"}`} /> Custom RBAC</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className={`w-3.5 h-3.5 ${plan === "ENTERPRISE" ? "text-purple-400" : "opacity-50"}`} /> SLA (99.9%)</li>
                  </ul>
                </button>
              </div>

              {/* Notification Banner */}
              <AnimatePresence>
                {(plan === "ENTERPRISE" || plan === "GROWTH") && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm py-3 px-4 rounded-xl flex items-center justify-center font-medium shadow-inner">
                      🚀 14-Day Enterprise Trial activated.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {errorMsg && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm py-3 px-4 rounded-xl text-center">
                  {errorMsg}
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={isSubmitting}
                  className="h-12 px-6 bg-[#08080a] border border-white/[0.08] text-white hover:bg-white/[0.04] disabled:opacity-50 font-medium rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex-grow h-12 bg-white text-black hover:bg-neutral-200 disabled:opacity-50 font-medium rounded-xl transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                  {isSubmitting ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Provisioning Workspace...</>
                  ) : (
                    <>Initialize Workspace <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
