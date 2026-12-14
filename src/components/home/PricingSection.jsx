"use client";

import { useState } from "react";

const plans = [
  {
    name: "Starter",
    icon: "♛",
    monthlyPrice: 0,
    description: "Start building your insights hub:",
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
  },
  {
    name: "Growth",
    icon: "▥",
    monthlyPrice: 17,
    description: "Start building your insights hub:",
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
    popular: true,
  },
  {
    name: "Premium",
    icon: "✦",
    monthlyPrice: 99,
    description: "Start building your insights hub:",
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
  },
];

export default function PricingSection() {
  const [billing, setBilling] = useState("monthly");

  const getPrice = (price) => {
    if (price === 0) return 0;

    return billing === "yearly"
      ? (price * 0.75).toFixed(2).replace(/\.00$/, "")
      : price;
  };

  return (
    <section
      id="pricing"
      className="relative bg-black px-5 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.25em] text-white/60">
            <span className="h-1 w-1 rounded-full bg-violet-500" />
            PRICING
            <span className="h-1 w-1 rounded-full bg-violet-500" />
          </div>

          <h2 className="mx-auto max-w-lg text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            Pay for the leverage,
            <br />
            not the listings
          </h2>
        </div>

        {/* Billing Toggle */}
        <div className="mb-8 flex justify-center">
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#202020] p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-4 py-1.5 text-xs transition ${
                billing === "monthly"
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Monthly
            </button>

            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition ${
                billing === "yearly"
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Yearly
              <span className="rounded-full bg-fuchsia-600 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                25%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex min-h-[270px] flex-col rounded-2xl border p-4 transition duration-300 hover:-translate-y-1 sm:p-5 ${
                plan.popular
                  ? "border-white/20 bg-gradient-to-b from-[#202020] to-[#111111] shadow-[0_0_30px_rgba(255,255,255,0.07)]"
                  : "border-white/10 bg-black"
              }`}
            >
              {/* Plan Name & Price */}
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-[#191919] text-sm text-fuchsia-300">
                    {plan.icon}
                  </span>

                  <h3 className="text-xl font-medium text-white/90">
                    {plan.name}
                  </h3>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-semibold tracking-tight">
                    ${getPrice(plan.monthlyPrice)}
                  </span>
                  <span className="text-[16px] text-white/50">/month</span>
                </div>
              </div>

              {/* Description */}
              <p className="mb-3  text-white/90">
                {plan.description}
              </p>

              {/* Features */}
              <ul className="mb-6 flex flex-col gap-2.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs leading-4 text-white/55 sm:text-sm"
                  >
                    <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] bg-white/15 text-[14px] text-white">
                      +
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Choose Plan Button */}
              <a
                href={`/register?plan=${plan.name.toLowerCase()}`}
                className={`mt-auto flex h-10 items-center justify-between rounded-lg px-3 text-xs sm:text-sm font-medium transition ${
                  plan.popular
                    ? "bg-white text-black hover:bg-white/90"
                    : "bg-[#292929] text-white hover:bg-[#383838]"
                }`}
              >
                Choose This Plan
                <span className="text-lg">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
