'use client';

import { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "@/lib/auth-client";
import { Button,toast } from "@heroui/react";
import { useRouter } from "next/navigation";

const navLinks = [
  { name: "Browse Jobs", href: "/jobs" },
  { name: "For Employers", href: "/employers" },
  { name: "Company", href: "/about" },
  { name: "Pricing", href: "/pricing" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const [isSignOut, setIsSignOut]=useState(false);
  const {data: session, isPending} = useSession();
  // console.log('session data in Navbar', session, 'Is pending', isPending);
  const user = session?.user;
  const handleSignout=async()=>{
    try{
      setIsSignOut(true);
      const {error}= await signOut();
      if(error){
        throw new Error(error.message || "Sign out failed");
      }
      setIsMenuOpen(false);
      toast.success("Signed out successfully!", {
      description: "You have been logged out of your account.",
    })
      router.push("/");
      router.refresh();
    }catch(error){
      console.log("Sign out error:",error);
      toast.danger('Sign out failed!',{
        description: error.message || 'Something went wrong. Please try again.',
      })
    }finally{
      setIsSignOut(false);
    }

  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#1c1c1c]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center text-2xl font-extrabold tracking-tight"
        >
          <span className="text-blue-500">hire</span>
          <span className="text-orange-400">loop</span>
          <span className="ml-0.5 text-orange-400">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-gray-300 transition hover:text-white"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Auth Buttons */}
          <div className="flex items-center gap-5 border-l border-white/10 pl-7">
            {isPending?(
                <p className="text-sm text-gray-400">Loading....</p>
            ):user ? (
              <>
                <p className="px-4 text-sm text-gray-300">Hi, {user.name}!</p>
                <Button
                  onPress={handleSignout}
                  isDisabled={isSignOut}
                  className="bg-red-500 text-white"
                >
                  {isSignOut ? "Sign Out..." : "Sign Out"}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/signin"
                  className="text-sm font-semibold text-violet-400 transition hover:text-violet-300"
                >
                  Sign In
                </Link>

                <Link
                  href="/auth/signup"
                  className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:scale-105 hover:shadow-violet-600/40"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? (
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-[#1c1c1c] px-5 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Auth Buttons */}
          <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-5">
            {isPending?(<p className="text-sm text-gray-400">Loading....</p>) : user ? (
              <>
                <p className="px-4 text-sm text-gray-300">Hi, {user.name}</p>
                <Button
                  onPress={handleSignout}
                  isDisabled={isSignOut}
                  className="bg-red-500 text-white"
                >
                  {isSignOut ? "SigningOut...." : "Sign Out"}
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/signin"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-lg border border-white/10 px-4 py-3 text-center text-sm font-semibold text-violet-400 transition hover:bg-white/5"
                >
                  Sign In
                </Link>

                <Link
                  href="/auth/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
