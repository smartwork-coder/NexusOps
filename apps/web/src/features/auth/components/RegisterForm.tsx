"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppDispatch } from "../../../store";
import { setCredentials } from "../../../store/slices/authSlice";
import { apiClient } from "../../../lib/api";
import { AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { GoogleAuthButton } from "./GoogleAuthButton";
import { GithubAuthButton } from "./GithubAuthButton";

const registerSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  orgName: z.string().min(2, "Organization name is required"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type RegisterValues = z.infer<typeof registerSchema>;

export const RegisterForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const [error, setError] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  const orgName = useWatch({
    control,
    name: "orgName",
    defaultValue: "",
  });

  const slug = orgName
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const handleGoogleSuccess = async (codeResponse: any) => {
    setError(null);
    try {
      const response = await apiClient.post("/auth/google", { token: codeResponse.access_token });
      const { user, token } = response.data;
      dispatch(setCredentials({ user, token }));
      
      const redirect = searchParams.get("redirect");
      if (redirect) {
        router.push(redirect);
      } else {
        router.push("/onboarding/organization");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to authenticate with Google.");
    }
  };

  const handleGoogleError = (error: any) => {
    setError("Google authentication was aborted or failed.");
  };

  const handleGithubLogin = async () => {
    setError(null);
    const clientId = process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID;
    
    if (!clientId || clientId.trim() === "") {
      setError("GitHub Client ID is not configured in environment variables.");
      return;
    }

    // Typical GitHub OAuth redirect
    const redirectUri = typeof window !== "undefined" ? `${window.location.origin}/auth/callback/github` : "";
    const githubUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=read:user user:email`;
    window.location.href = githubUrl;
  };

  const onSubmit = async (data: RegisterValues) => {
    setError(null);
    try {
      const response = await apiClient.post("/auth/register", data);
      const { user, token } = response.data;
      dispatch(setCredentials({ user, token }));
      
      const redirect = searchParams.get("redirect");
      if (redirect) {
        router.push(redirect);
      } else {
        router.push("/onboarding/organization");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create account. Please try again.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <GoogleAuthButton
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
          disabled={isSubmitting}
        />
        <GithubAuthButton
          onLogin={handleGithubLogin}
          disabled={isSubmitting}
        />
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-zinc-800" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-black px-2 text-zinc-500">Or continue with work email</span>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1.5">
            Full Name
          </label>
          <input
            {...register("fullName")}
            type="text"
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
            placeholder="Jane Doe"
          />
          {errors.fullName && (
            <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5 font-medium">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1.5">
            Organization Name
          </label>
          <input
            {...register("orgName")}
            type="text"
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
            placeholder="Acme Corp"
          />
          {slug && (
            <p className="text-xs text-zinc-500 mt-1.5 font-mono">
              nexusops.io/workspace/<span className="text-amber-500">{slug}</span>
            </p>
          )}
          {errors.orgName && (
            <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5 font-medium">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.orgName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1.5">
            Email address
          </label>
          <input
            {...register("email")}
            type="email"
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
            placeholder="jane@acme.com"
          />
          {errors.email && (
            <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5 font-medium">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all pr-10"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5 font-medium">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.password.message}
            </p>
          )}
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center items-center gap-2 bg-amber-500 text-black font-semibold py-2.5 px-4 rounded-xl hover:bg-amber-400 transition-all duration-200 active:scale-[0.98] disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Creating account...
            </>
          ) : (
            "Create Account"
          )}
        </button>

        <p className="text-center text-xs text-zinc-500 mt-6">
          By signing up, you agree to our{" "}
          <Link target="_blank" href="/terms-of-service" className="underline hover:text-zinc-300 transition-colors">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link target="_blank" href="/privacy-policy" className="underline hover:text-zinc-300 transition-colors">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
};
