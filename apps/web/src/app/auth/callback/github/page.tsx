"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppDispatch } from "../../../../store";
import { setCredentials } from "../../../../store/slices/authSlice";
import { apiClient } from "../../../../lib/api";
import { Loader2 } from "lucide-react";

export default function GithubCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const code = searchParams.get("code");
    if (!code) {
      router.push("/login?error=Missing+github+code");
      return;
    }

    const exchangeCode = async () => {
      try {
        const response = await apiClient.post("/auth/github", { code });
        // Depending on your API, it might return 'token' or 'accessToken'
        const user = response.data.user;
        const token = response.data.token || response.data.accessToken; 
        
        dispatch(setCredentials({ user, token }));
        if (user.email === 'smartworksetup.biz@gmail.com') {
          router.push("/admin");
        } else {
          router.push("/select-organization");
        }
      } catch (error) {
        console.error("GitHub auth error:", error);
        router.push("/login?error=GitHub+authentication+failed");
      }
    };

    exchangeCode();
  }, [searchParams, router, dispatch]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-zinc-400" />
        <p className="text-zinc-400">Authenticating with GitHub...</p>
      </div>
    </div>
  );
}
