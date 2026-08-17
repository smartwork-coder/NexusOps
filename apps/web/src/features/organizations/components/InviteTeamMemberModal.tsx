"use client";

import { useState } from "react";
import { usePermission } from "../hooks/usePermission";
import { X, Copy, CheckCircle2, Link as LinkIcon, Loader2, Users } from "lucide-react";
import { apiClient } from "@/lib/api";

interface InviteTeamMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InviteTeamMemberModal = ({ isOpen, onClose }: InviteTeamMemberModalProps) => {
  const canInvite = usePermission('INVITE_MEMBERS');
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("MEMBER");
  const [team, setTeam] = useState("Engineering");
  const [isLoading, setIsLoading] = useState(false);
  const [magicLink, setMagicLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  if (!canInvite) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-md w-full shadow-2xl relative text-center">
          <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-zinc-400 mb-6">
            You do not have permission to invite members to this organization. Only Admins and Owners can perform this action.
          </p>
          <button onClick={onClose} className="w-full h-12 bg-zinc-800 text-white font-medium rounded-xl hover:bg-zinc-700 transition-colors">
            Close
          </button>
        </div>
      </div>
    );
  }

  const handleGenerateLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Mock API call to generate token
      await new Promise(resolve => setTimeout(resolve, 800));
      const mockToken = `inv_${Math.random().toString(36).substring(2, 10)}`;
      setMagicLink(`${window.location.origin}/invite/accept?token=${mockToken}`);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (magicLink) {
      navigator.clipboard.writeText(magicLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors">
          <X className="w-5 h-5" />
        </button>
        
        <h2 className="text-xl font-bold text-white mb-1">Invite Team Member</h2>
        <p className="text-sm text-zinc-400 mb-6">Send an invite link to bring new members into your workspace.</p>

        <form onSubmit={handleGenerateLink} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@company.com"
              required
              className="w-full h-11 px-3 rounded-xl bg-black border border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none text-white text-sm transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-black border border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none text-white text-sm transition-all"
              >
                <option value="ADMIN">Admin</option>
                <option value="MANAGER">Manager</option>
                <option value="MEMBER">Member</option>
                <option value="VIEWER">Viewer</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Team</label>
              <select
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-black border border-zinc-800 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none text-white text-sm transition-all"
              >
                <option value="Engineering">Engineering</option>
                <option value="Sales">Sales</option>
                <option value="Product">Product</option>
                <option value="Design">Design</option>
              </select>
            </div>
          </div>

          {!magicLink ? (
            <button
              type="submit"
              disabled={isLoading || !email}
              className="w-full h-11 mt-2 bg-amber-500 text-black hover:bg-amber-400 disabled:opacity-50 font-bold uppercase tracking-wider text-sm rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Generate Invite Link"}
            </button>
          ) : (
            <div className="mt-4 pt-4 border-t border-zinc-800 space-y-2">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                <LinkIcon className="w-3.5 h-3.5" /> Magic Link Ready
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={magicLink}
                  className="flex-1 h-11 px-3 rounded-xl bg-black border border-zinc-800 text-zinc-300 text-sm outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="h-11 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white transition-colors flex items-center gap-2 font-medium text-sm"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
