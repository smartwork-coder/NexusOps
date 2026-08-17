"use client";

import { useState } from "react";
import { apiClient } from "@/lib/api";
import { Loader2, CheckCircle2 } from "lucide-react";

export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    workEmail: "",
    companyName: "",
    teamSize: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      await apiClient.post('/admin/leads', {
        ...formData,
        source: 'REQUEST_DEMO'
      });
      setIsSuccess(true);
    } catch (err: any) {
      console.error("Failed to submit lead", err);
      setError(err.response?.data?.message || "Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 w-full bg-zinc-950 relative z-20 scroll-mt-24 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Ready to upgrade?
          </h2>
          <p className="max-w-[700px] text-zinc-400 md:text-xl">
            Get in touch with our enterprise team to see how NexusOps can transform your workflow.
          </p>
        </div>

        <div className="max-w-xl mx-auto rounded-3xl border border-zinc-800 bg-black/60 backdrop-blur-xl p-8 md:p-10 shadow-[0_0_50px_-12px_rgba(245,158,11,0.05)] min-h-[500px] flex flex-col justify-center">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-300">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Request Received!</h3>
              <p className="text-zinc-400">
                Our enterprise team has been notified and will be in touch shortly.
              </p>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-500 text-sm font-medium">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    placeholder="Jane"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl bg-zinc-900/50 border border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all text-white placeholder:text-zinc-600"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    placeholder="Doe"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl bg-zinc-900/50 border border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  Work Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="jane@company.com"
                  required
                  value={formData.workEmail}
                  onChange={(e) => setFormData(prev => ({ ...prev, workEmail: e.target.value }))}
                  className="w-full h-12 px-4 rounded-xl bg-zinc-900/50 border border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all text-white placeholder:text-zinc-600"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="company" className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  Company Name
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Acme Corp"
                  required
                  value={formData.companyName}
                  onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                  className="w-full h-12 px-4 rounded-xl bg-zinc-900/50 border border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all text-white placeholder:text-zinc-600"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="team-size" className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  Team Size
                </label>
                <select
                  id="team-size"
                  required
                  value={formData.teamSize}
                  onChange={(e) => setFormData(prev => ({ ...prev, teamSize: e.target.value }))}
                  className="w-full h-12 px-4 rounded-xl bg-zinc-900/50 border border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all text-white appearance-none"
                >
                  <option value="" disabled className="text-zinc-500">Select team size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="200+">200+ employees</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  placeholder="How can we help your team?"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all text-white placeholder:text-zinc-600 resize-none"
                />
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full h-12 bg-amber-500 text-black hover:bg-amber-400 disabled:opacity-50 font-bold uppercase tracking-wider rounded-xl transition-colors mt-4 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
                ) : (
                  "Request Demo"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
