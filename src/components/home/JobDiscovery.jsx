import Link from "next/link";
import { Briefcase, MapPin, CircleDollar } from "@gravity-ui/icons";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives.",
    location: "New York, USA",
    workType: "Hybrid",
    salary: "€25–€40/hour",
  },
  {
    id: 2,
    title: "Frontend Developer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives.",
    location: "New York, USA",
    workType: "Hybrid",
    salary: "€25–€40/hour",
  },
  {
    id: 3,
    title: "Frontend Developer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives.",
    location: "New York, USA",
    workType: "Hybrid",
    salary: "€25–€40/hour",
  },
  {
    id: 4,
    title: "Frontend Developer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives.",
    location: "New York, USA",
    workType: "Hybrid",
    salary: "€25–€40/hour",
  },
  {
    id: 5,
    title: "Frontend Developer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives.",
    location: "New York, USA",
    workType: "Hybrid",
    salary: "€25–€40/hour",
  },
  {
    id: 6,
    title: "Frontend Developer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives.",
    location: "New York, USA",
    workType: "Hybrid",
    salary: "€25–€40/hour",
  },
];

function JobDiscovery() {
  return (
    <section className="relative bg-black px-5 pb-20 pt-16 text-white sm:pt-20 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
          {/* Section Label */}
          <div className="mb-3 flex items-center gap-3">
            <span className="h-1 w-1 rounded-full bg-violet-500" />

            <p className="text-xs font-medium tracking-[0.12em] text-white/70">
              SMART JOB DISCOVERY
            </p>

            <span className="h-1 w-1 rounded-full bg-violet-500" />
          </div>

          {/* Heading */}
          <h2 className="max-w-xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-[36px]">
            The roles you'd never
            <br />
            find by searching
          </h2>
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="group flex min-h-[205px] flex-col rounded-xl border border-white/[0.04] bg-[#171717] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-[#1b1b1b]"
            >
              {/* Job Title */}
              <h3 className="text-2xl font-medium tracking-tight text-white">
                {job.title}
              </h3>

              {/* Job Description */}
              <p className="mt-2 line-clamp-2 max-w-sm text-base leading-relaxed text-white/50">
                {job.description}
              </p>

              {/* Job Information */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {/* Location */}
                <span className="inline-flex items-center gap-2 rounded-full bg-[#252525] px-3 py-1.5 text-sm text-white/80">
                  <MapPin
                    width={16}
                    height={16}
                    className="shrink-0 text-violet-400"
                  />
                  {job.location}
                </span>

                {/* Work Type */}
                <span className="inline-flex items-center gap-2 rounded-full bg-[#252525] px-3 py-1.5 text-sm text-white/80">
                  <Briefcase
                    width={16}
                    height={16}
                    className="shrink-0 text-violet-400"
                  />
                  {job.workType}
                </span>

                {/* Salary */}
                <span className="inline-flex items-center gap-2 rounded-full bg-[#252525] px-3 py-1.5 text-sm text-white/80">
                  <CircleDollar
                    width={16}
                    height={16}
                    className="shrink-0 text-violet-400"
                  />
                  {job.salary}
                </span>
              </div>

              {/* Apply Now */}
              <Link
                href="/jobs"
                className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-xl font-medium text-white/90 transition-colors hover:text-violet-400"
              >
                Apply Now
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          ))}
        </div>

        {/* View All Jobs */}
        <div className="mt-9 flex justify-center sm:mt-10">
          <Link
            href="/jobs"
            className="rounded-md bg-white px-6 py-3 text-lg font-semibold text-black transition-all duration-300 hover:bg-violet-100 hover:shadow-lg hover:shadow-violet-500/10"
          >
            View all jobs
          </Link>
        </div>
      </div>
    </section>
  );
}

export default JobDiscovery;
