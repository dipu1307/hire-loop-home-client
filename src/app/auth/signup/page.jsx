"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

function getPasswordStrength(password) {
  if (!password) return 0;

  let score = 0;

  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  return score;
}

export default function SignUpPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [accountExists, setAccountExists] = useState(false);

  const passwordStrength = useMemo(
    () => getPasswordStrength(formData.password),
    [formData.password],
  );

  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];

  const strengthColors = [
    "bg-white/10",
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-400",
    "bg-emerald-500",
  ];

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFormError("");
    setAccountExists(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setFormError("");
    setAccountExists(false);

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();

    if (!name || !email || !formData.password || !formData.confirmPassword) {
      setFormError("Please fill in all fields.");
      toast.warning("Missing information", {
        description: "Please complete all the required fields.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Please enter a valid email address.");
      toast.warning("Invalid email", {
        description: "Please check your email address.",
      });
      return;
    }

    if (formData.password.length < 8) {
      setFormError("Password must be at least 8 characters long.");
      toast.warning("Weak password", {
        description: "Use at least 8 characters for your password.",
      });
      return;
    }

    if (formData.password.length > 128) {
      setFormError("Password cannot be longer than 128 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setFormError("Passwords do not match.");
      toast.warning("Password mismatch", {
        description: "Please make sure both passwords match.",
      });
      return;
    }

    if (!acceptedTerms) {
      setFormError("Please accept the Terms & Conditions to continue.");
      toast.warning("Terms & Conditions", {
        description: "You must accept the terms before creating an account.",
      });
      return;
    }

    try {
      setIsLoading(true);

      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password: formData.password,
        callbackURL: "/",
      });

      if (error) {
        const message = error.message || "Unable to create your account.";
        const isExistingAccount = /already|exist|registered|duplicate/i.test(
          message,
        );

        setAccountExists(isExistingAccount);
        setFormError(
          isExistingAccount
            ? "An account may already exist with this email address. Try signing in instead."
            : message,
        );

        toast.danger(
          isExistingAccount ? "Account may already exist" : "Signup failed",
          {
            description: isExistingAccount
              ? "Try signing in with your existing account."
              : message,
          },
        );

        return;
      }

      if (data) {
        toast.success("Account created successfully!", {
          description: "Welcome to HireLoop. Your account is ready.",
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

      <div className="mx-auto w-full max-w-[480px]">
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            <span className="text-[10px] font-medium tracking-[0.2em] text-white/60">
              JOIN HIRELOOP
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Create your account
          </h1>

          <p className="mt-3 text-sm text-white/50">
            Start your journey toward your next opportunity.
          </p>
        </div>

        {/* Signup Card */}
        <div className="rounded-2xl border border-white/10 bg-[#111111]/95 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.4)] sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-white/85"
              >
                Full Name
              </label>

              <input
                id="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(event) => updateField("name", event.target.value)}
                disabled={isLoading}
                className="h-12 w-full rounded-xl border border-white/10 bg-[#1b1b1b] px-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10 disabled:opacity-60"
              />
            </div>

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
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-white/85"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create a password"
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

              {/* Password Strength */}
              {formData.password && (
                <div className="mt-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs text-white/45">
                      Password strength
                    </span>

                    <span
                      className={`text-xs font-medium ${
                        passwordStrength === 4
                          ? "text-emerald-400"
                          : passwordStrength >= 3
                            ? "text-yellow-400"
                            : "text-red-400"
                      }`}
                    >
                      {strengthLabels[passwordStrength]}
                    </span>
                  </div>

                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          passwordStrength >= level
                            ? strengthColors[passwordStrength]
                            : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-2 text-[11px] leading-5 text-white/40">
                    Use 8+ characters, uppercase and lowercase letters, numbers,
                    and symbols for a stronger password.
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-white/85"
              >
                Confirm Password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={(event) =>
                    updateField("confirmPassword", event.target.value)
                  }
                  disabled={isLoading}
                  className="h-12 w-full rounded-xl border border-white/10 bg-[#1b1b1b] px-4 pr-14 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10 disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-white/45 transition hover:text-white"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>

              {formData.confirmPassword && (
                <p
                  className={`mt-2 text-xs ${
                    formData.password === formData.confirmPassword
                      ? "text-emerald-400"
                      : "text-red-400"
                  }`}
                >
                  {formData.password === formData.confirmPassword
                    ? "Passwords match"
                    : "Passwords do not match"}
                </p>
              )}
            </div>

            {/* Terms & Conditions */}
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
                disabled={isLoading}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-violet-600"
              />

              <span className="text-xs leading-5 text-white/55">
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="font-medium text-violet-400 transition hover:text-violet-300"
                >
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-violet-400 transition hover:text-violet-300"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {/* Error Message */}
            {formError && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300"
              >
                <p>{formError}</p>

                {accountExists && (
                  <Link
                    href="/login"
                    className="mt-2 inline-block font-semibold text-white underline underline-offset-4 hover:text-violet-300"
                  >
                    Go to Sign In →
                  </Link>
                )}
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
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </form>

          {/* Sign In Link */}
          <div className="mt-6 border-t border-white/10 pt-6 text-center">
            <p className="text-sm text-white/50">
              Already have an account?{" "}
              <Link
                href="/auth/signin"
                className="font-semibold text-violet-400 transition hover:text-violet-300"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom Note */}
        <p className="mt-6 text-center text-xs text-white/30">
          By joining HireLoop, you are taking the next step in your career.
        </p>
      </div>
    </main>
  );
}
