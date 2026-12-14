"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "@heroui/react";

export default function SignInPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFormError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    const email = formData.email.trim().toLowerCase();

    if (!email || !formData.password) {
      setFormError("Please enter your email and password.");

      toast.warning("Missing information", {
        description: "Both email and password are required.",
      });

      return;
    }

    try {
      setIsLoading(true);

      const { data, error } = await authClient.signIn.email({
        email,
        password: formData.password,
        rememberMe,
        callbackURL: "/",
      });

      if (error) {
        const message = error.message || "Unable to sign in. Please try again.";

        setFormError(message);

        toast.danger("Sign in failed", {
          description: message,
        });

        return;
      }

      if (data) {
        toast.success("Welcome back!", {
          description: "You have successfully signed in.",
        });

        router.push("/");
        router.refresh();
      }
    } catch (error) {
      const message =
        error?.message || "Something went wrong. Please try again.";

      setFormError(message);

      toast.danger("Something went wrong", {
        description: message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative isolate min-h-[calc(100vh-80px)] overflow-hidden bg-black px-5 py-14 text-white sm:py-20">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[350px] w-[650px] max-w-full -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[130px]"
      />

      <div className="mx-auto w-full max-w-[460px]">
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            <span className="text-[10px] font-medium tracking-[0.2em] text-white/60">
              WELCOME BACK
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Sign in to HireLoop
          </h1>

          <p className="mt-3 text-sm text-white/50">
            Welcome back! Enter your details to access your account.
          </p>
        </div>

        {/* Sign In Card */}
        <div className="rounded-2xl border border-white/10 bg-[#111111]/95 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.4)] sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-white/85"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(event) => updateField("email", event.target.value)}
                disabled={isLoading}
                className="h-12 w-full rounded-xl border border-white/10 bg-[#1b1b1b] px-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10 disabled:opacity-60"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-white/85"
                >
                  Password
                </label>

                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-medium text-violet-400 transition hover:text-violet-300"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(event) =>
                    updateField("password", event.target.value)
                  }
                  disabled={isLoading}
                  className="h-12 w-full rounded-xl border border-white/10 bg-[#1b1b1b] px-4 pr-14 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10 disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-white/45 transition hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                disabled={isLoading}
                className="h-4 w-4 cursor-pointer accent-violet-600"
              />

              <span className="text-xs text-white/55">Remember me</span>
            </label>

            {/* Error Message */}
            {formError && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300"
              >
                {formError}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 border-t border-white/10 pt-6 text-center">
            <p className="text-sm text-white/50">
              Don't have an account?{" "}
              <Link
                href="/auth/signup"
                className="font-semibold text-violet-400 transition hover:text-violet-300"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom Note */}
        <p className="mt-6 text-center text-xs text-white/30">
          Your next career opportunity starts here.
        </p>
      </div>
    </main>
  );
}
