"use client";

import Image from "next/image";
import { motion } from "motion/react";

import { Briefcase, ChartColumn, Magnifier, Star } from "@gravity-ui/icons";

import { globeContent, statsContainer, statCard } from "@/lib/animation";

const stats = [
  {
    value: "50K",
    label: "Active Jobs",
    Icon: Briefcase,
  },
  {
    value: "12K",
    label: "Companies",
    Icon: ChartColumn,
  },
  {
    value: "2M",
    label: "Job Seekers",
    Icon: Magnifier,
  },
  {
    value: "97%",
    label: "Satisfaction Rate",
    Icon: Star,
  },
];

export default function GlobeStats() {
  return (
    <section className="relative isolate min-h-[620px] overflow-visible bg-transparent text-white md:h-[492px] md:min-h-0">
      {/* Globe Image */}
      <div className="pointer-events-none absolute left-1/2 top-[-340px] z-0 w-[720px] max-w-none -translate-x-1/2 sm:top-[-430px] sm:w-[900px] lg:top-[-520px] lg:w-[1050px]">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src="/images/globe.png"
            alt="Glowing purple earth globe"
            width={1080}
            height={1105}
            priority
            className="h-auto w-full object-contain"
          />
        </motion.div>
      </div>

      {/* Globe Content */}
      <motion.div
        variants={globeContent}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl flex-col items-center px-5 pb-8 pt-[170px] md:h-full md:min-h-0 md:pb-[31px] md:pt-[170px]"
      >
        {/* Secondary Heading */}
        <motion.h2
          variants={globeContent}
          className="max-w-2xl text-center text-2xl font-normal leading-tight tracking-tight text-white/90 sm:text-3xl lg:text-[28px]"
        >
          Assisting over{" "}
          <span className="font-medium text-white">15,000 job seekers</span>
          <br />
          find their dream positions.
        </motion.h2>

        {/* Statistics Cards */}
        <motion.div
          variants={statsContainer}
          className="mx-auto mt-auto grid w-full max-w-5xl grid-cols-2 gap-3 pt-10 sm:gap-5 md:grid-cols-4"
        >
          {stats.map(({ value, label, Icon }) => (
            <motion.div
              key={label}
              variants={statCard}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex h-[132px] w-full flex-col items-start justify-between rounded-xl border border-white/10 bg-gradient-to-br from-black/95 to-[#191919]/95 p-3 shadow-xl backdrop-blur-xl transition-colors duration-300 hover:border-violet-500/40 sm:p-4 md:h-[164px]"
            >
              {/* Card Icon */}
              <Icon width={16} height={16} className="shrink-0 text-white" />

              {/* Card Information */}
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl md:text-[40px]">
                  {value}
                </h3>

                <p className="text-[10px] text-white/80 sm:text-xs">{label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
