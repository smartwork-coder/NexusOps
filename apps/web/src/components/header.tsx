"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { Button, buttonVariants } from "./ui/button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useAppSelector, useAppDispatch } from "@/store";
import { logout } from "@/store/slices/authSlice";
import { useRouter, usePathname } from "next/navigation";
import { LogOut, LayoutDashboard, ChevronDown } from "lucide-react";

function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<"up" | "down" | "top">("top");
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const updateScrollDirection = () => {
      const scrollY = window.scrollY;
      const direction = scrollY > lastScrollY ? "down" : "up";
      
      if (direction !== scrollDirection && (scrollY - lastScrollY > 10 || scrollY - lastScrollY < -10)) {
        setScrollDirection(direction);
      }
      lastScrollY = scrollY > 0 ? scrollY : 0;
      
      setIsAtTop(scrollY < 50);
    };

    window.addEventListener("scroll", updateScrollDirection);
    return () => window.removeEventListener("scroll", updateScrollDirection);
  }, [scrollDirection]);

  return { scrollDirection, isAtTop };
}

export const Header = () => {
  const { scrollDirection, isAtTop } = useScrollDirection();
  const pathname = usePathname();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.push("/");
  };

  if (pathname !== '/' && pathname !== '/terms-of-service' && pathname !== '/privacy-policy') {
    return null;
  }

  return (
    <div
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isAtTop
          ? "pt-0 bg-transparent border-transparent"
          : "py-0 bg-black/60 backdrop-blur-md border-b border-zinc-800/60",
        scrollDirection === "down" && !isAtTop ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <header className={cn("flex items-center justify-between container mx-auto px-4 md:px-6", isAtTop ? "mt-4 md:mt-8 mb-4 md:mb-8" : "py-4")}>
        <Link href="/" className="flex items-center gap-2">
          <Logo className="w-[100px] md:w-[120px]" />
          <span className="text-[10px] font-mono border border-primary/50 text-primary px-1.5 py-0.5 rounded-full mt-1">BETA</span>
        </Link>
        <nav className="flex max-lg:hidden absolute left-1/2 -translate-x-1/2 items-center justify-center gap-x-10">
          {["Features", "Solutions", "Pricing", "Contact"].map((item) => (
            <Link
              className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
              href={`#${item.toLowerCase()}`}
              key={item}
            >
              {item}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 max-lg:hidden">
          {!isAuthenticated ? (
            <>
              <Link className="uppercase transition-colors ease-out duration-150 font-mono text-foreground/80 hover:text-foreground" href="/login">
                Sign In
              </Link>
              <Link href="/register" className={cn(buttonVariants({ variant: "default", size: "sm" }), "h-10 px-4 text-xs")}>
                Start Free Trial
              </Link>
            </>
          ) : (
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors">
                <div className="w-6 h-6 rounded-full bg-amber-500 text-black flex items-center justify-center text-xs font-bold uppercase">
                  {user?.name?.charAt(0) || user?.email?.charAt(0) || "U"}
                </div>
                <span className="text-sm font-medium text-white max-w-[100px] truncate">
                  {user?.name || user?.email?.split('@')[0]}
                </span>
                <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
              </button>
              
              <div className="absolute right-0 top-full mt-2 w-48 rounded-xl bg-black border border-zinc-800 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right scale-95 group-hover:scale-100">
                <div className="p-1 space-y-1">
                  <Link 
                    href={user?.email === 'smartworksetup.biz@gmail.com' ? '/admin' : '/select-organization'} 
                    className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                  <div className="h-px w-full bg-zinc-800 my-1" />
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <MobileMenu />
      </header>
    </div>
  );
};
