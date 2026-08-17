import { LoginForm } from "@/features/auth/components/LoginForm";
import Link from "next/link";
import { Logo } from "@/components/logo";

export default function LoginPage() {
  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Welcome back to NexusOps
        </h2>
        <p className="text-sm text-zinc-400 mt-2">
          Enter your credentials to access your tenant workspace
        </p>
      </div>

      <div className="bg-transparent">
        <LoginForm />
      </div>

      <p className="text-center text-sm text-zinc-400 mt-8">
        Don't have an account?{" "}
        <Link href="/register" className="font-semibold text-white hover:text-amber-500 transition-colors">
          Sign up
        </Link>
      </p>
    </div>
  );
}
