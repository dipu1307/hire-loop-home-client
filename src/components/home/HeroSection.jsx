"use client";

import { motion } from "motion/react";
import { Magnifier } from "@gravity-ui/icons";

import {
  fadeUp,
  heroContainer,
  trendingItem,
  typewriterContainer,
  typewriterCharacter,
} from "@/lib/animation";

export default function HeroSection() {
  const trendingJobs = [
    "Product Designer",
    "AI Engineering",
    "DevOps Engineer",
  ];
  const badgeText = "50,000+ NEW JOBS THIS MONTH";

  return (
    <section className="relative z-10 bg-black px-5 pb-7 pt-20 text-white sm:pt-24">
      {/* Hero Content Container */}
      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-5xl flex-col items-center"
      >
        {/* Jobs Badge */}

        <motion.div
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-white/80"
        >
          <span>💼</span>

          <motion.span
            aria-label={badgeText}
            className="inline"
            variants={typewriterContainer}
            initial="hidden"
            animate="visible"
          >
            <span aria-hidden="true">
              {Array.from(badgeText).map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  variants={typewriterCharacter}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </span>

            <motion.span
              aria-hidden="true"
              className="ml-0.5 inline-block h-3 w-[2px] bg-blue-500 align-middle"
              animate={{ opacity: [1, 0, 1] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={fadeUp}
          className="max-w-3xl text-center text-[30px] font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[52px]"
        >
          Find Your Dream{" "}
          <span className="bg-gradient-to-r from-violet-300 to-violet-500 bg-clip-text text-transparent">
            Job
          </span>{" "}
          Today
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-xl text-center text-sm leading-6 text-white/50 sm:text-base"
        >
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role — faster.
        </motion.p>

        {/* Job Search Form */}
        <motion.form
          variants={fadeUp}
          action="/jobs"
          method="GET"
          className="mt-7 flex w-full max-w-[430px] flex-col gap-2 rounded-2xl border border-white/10 bg-[#171717] p-2 shadow-[0_0_35px_rgba(99,65,255,0.12)] sm:flex-row sm:items-center lg:max-w-[760px]"
        >
          {/* Job Title Input */}
          <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2">
            <Magnifier
              width={19}
              height={19}
              className="shrink-0 text-white/60"
            />

            <input
              type="text"
              name="q"
              aria-label="Job title, skill or company"
              placeholder="Job title, skill or company"
              className="w-full min-w-0 bg-transparent text-xs text-white outline-none placeholder:text-white/40 sm:text-sm"
            />
          </div>

          {/* Divider */}
          <div className="hidden h-7 w-px bg-white/10 sm:block" />

          {/* Location Input */}
          <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2">
            <span className="text-lg text-white/60">◎</span>

            <input
              type="text"
              name="location"
              aria-label="Location or Remote"
              placeholder="Location or Remote"
              className="w-full min-w-0 bg-transparent text-xs text-white outline-none placeholder:text-white/40 sm:text-sm"
            />
          </div>

          {/* Search Button */}
          <motion.button
            type="submit"
            aria-label="Search jobs"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-11 w-full shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-violet-600/20 transition hover:brightness-110 sm:w-11"
          >
            <Magnifier width={20} height={20} />
          </motion.button>
        </motion.form>

        {/* Trending Positions */}
        <motion.div
          variants={fadeUp}
          className="mt-4 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="mr-1 text-[11px] text-white/40">
            Trending Position
          </span>

          {trendingJobs.map((job) => (
            <motion.a
              key={job}
              href={`/jobs?q=${encodeURIComponent(job)}`}
              variants={trendingItem}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[10px] font-medium text-white/80 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
            >
              {job}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
