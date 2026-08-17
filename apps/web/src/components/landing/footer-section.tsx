"use client";

import { Button } from "../ui/button";
import { Logo } from "../logo";
import Link from "next/link";
export const FooterSection = () => {
  return (
    <footer className="w-full bg-black relative z-20  pb-12">
      <div className="container mx-auto px-4 md:px-6">

        <div className="border-t border-zinc-900 pt-12 flex flex-col lg:flex-row justify-between items-center gap-6">
          <Link href="/">
            <Logo className="w-[120px]" />
          </Link>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-sm text-zinc-500">
            <Link href="#features" className="hover:text-zinc-300 transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-zinc-300 transition-colors">Pricing</Link>
            <Link href="/privacy-policy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-zinc-300 transition-colors">Terms of Service</Link>
          </div>
          <p className="text-sm text-zinc-600">
            © {new Date().getFullYear()} NexusOps Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
