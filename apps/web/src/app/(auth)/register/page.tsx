import { RegisterForm } from "@/features/auth/components/RegisterForm";
import Link from "next/link";
import { Logo } from "@/components/logo";

export default function RegisterPage() {
  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Create your workspace
        </h2>
        <p className="text-sm text-zinc-400 mt-2">
          Enter your details below to create your workspace and get started
        </p>
      </div>

      <div className="bg-transparent">
        <RegisterForm />
      </div>

      <p className="text-center text-sm text-zinc-400 mt-8">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-white hover:text-amber-500 transition-colors">
          Sign in
        </Link>
      </p>
    </div>
  );
}
