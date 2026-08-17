"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { apiClient } from "@/lib/api";
import { useAppSelector } from "@/store";
import { useTenant } from "@/features/organizations/hooks/useTenant";
import { Loader2, Building2, Users, AlertCircle } from "lucide-react";
import Link from "next/link";

interface InviteData {
  orgName: string;
  orgId: string;
  teamName: string;
  role: string;
  email: string;
}

export default function InviteAcceptPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [inviteData, setInviteData] = useState<InviteData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAccepting, setIsAccepting] = useState(false);

  const user = useAppSelector((state) => state.auth.user);
  const { switchOrganization } = useTenant();

  useEffect(() => {
    if (!token) {
      setError("No invitation token provided.");
      setIsLoading(false);
      return;
    }

    const verifyToken = async () => {
      try {
        const response = await apiClient.get(`/invitations/verify?token=${token}`);
        setInviteData(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Invalid or expired invitation token.");
      } finally {
        setIsLoading(false);
      }
    };

    verifyToken();
  }, [token]);

  // Auto-accept if user is already logged in
  useEffect(() => {
    if (user && inviteData && token && !isAccepting) {
      handleAcceptInvite();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, inviteData]);

  const handleAcceptInvite = async () => {
    setIsAccepting(true);
    try {
      const response = await apiClient.post("/invitations/accept", { token });
      switchOrganization(response.data.orgId);
    } catch (err) {
      console.error("Failed to accept invite", err);
      setError("Failed to accept invitation. Please try again.");
      setIsAccepting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full">
        <Loader2 className="w-8 h-8 animate-spin text-amber-500 mb-4" />
        <p className="text-zinc-400">Verifying invitation...</p>
      </div>
    );
  }

  if (error || !inviteData) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full max-w-md mx-auto px-4 relative z-10">
        <div className="w-full bg-black/60 backdrop-blur-xl border border-red-500/30 rounded-3xl p-8 shadow-2xl text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Invalid Invitation</h2>
          <p className="text-zinc-400 mb-8">{error}</p>
          <Link href="/" className="inline-flex h-12 items-center justify-center rounded-xl bg-zinc-800 px-6 font-medium text-white hover:bg-zinc-700 transition-colors">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  if (isAccepting) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full">
        <Loader2 className="w-8 h-8 animate-spin text-amber-500 mb-4" />
        <p className="text-zinc-400">Setting up your workspace...</p>
      </div>
    );
  }

  // Not logged in view
  const redirectUrl = encodeURIComponent(`/invite/accept?token=${token}`);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-md mx-auto relative z-10 px-4">
      <div className="w-full bg-black/60 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center shadow-lg relative z-10">
              <Building2 className="w-8 h-8 text-amber-500" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-blue-500 border-4 border-black flex items-center justify-center z-20">
              <Users className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">You've been invited!</h2>
        <p className="text-zinc-400 mb-8">
          You have been invited to join <span className="font-semibold text-white">{inviteData.orgName}</span> as a {inviteData.role} on the <span className="font-semibold text-white">{inviteData.teamName}</span> team.
        </p>

        <div className="space-y-4">
          <Link
            href={`/register?redirect=${redirectUrl}`}
            className="flex items-center justify-center w-full h-12 bg-amber-500 text-black hover:bg-amber-400 font-bold uppercase tracking-wider rounded-xl transition-colors"
          >
            Accept Invitation
          </Link>
          <div className="text-sm text-zinc-500">
            Already have an account?{" "}
            <Link href={`/login?redirect=${redirectUrl}`} className="text-amber-500 hover:text-amber-400 font-medium">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
