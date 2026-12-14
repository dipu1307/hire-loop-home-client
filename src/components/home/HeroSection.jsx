import { Magnifier } from "@gravity-ui/icons";

export default function HeroSection() {
  const trendingJobs = [
    "Product Designer",
    "AI Engineering",
    "DevOps Engineer",
  ];

  return (
    <section className="relative z-10 bg-black px-5 pb-7 pt-20 text-white sm:pt-24">
      {/* Hero Content Container */}
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        {/* Jobs Badge */}
        <div className="mb-5 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-sm">
          <span className="text-sm">💼</span>

          <p className="text-[10px] font-medium tracking-wider text-white/60 sm:text-xs">
            <span className="font-bold text-white">50,000+</span> NEW JOBS THIS
            MONTH
          </p>
        </div>

        {/* Main Heading */}
        <h1 className="max-w-3xl text-center text-[30px] font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[52px]">
          Find Your Dream{" "}
          <span className="bg-gradient-to-r from-violet-300 to-violet-500 bg-clip-text text-transparent">
            Job
          </span>{" "}
          Today
        </h1>

        {/* Description */}
        <p className="mt-4 max-w-xl text-center text-sm leading-6 text-white/50 sm:text-base">
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role — faster.
        </p>

        {/* Job Search Form */}
        <form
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
          <button
            type="submit"
            aria-label="Search jobs"
            className="flex h-11 w-full shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-violet-600/20 transition hover:brightness-110 sm:w-11"
          >
            <Magnifier width={20} height={20} />
          </button>
        </form>

        {/* Trending Positions */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-[11px] text-white/40">
            Trending Position
          </span>

          {trendingJobs.map((job) => (
            <a
              key={job}
              href={`/jobs?q=${encodeURIComponent(job)}`}
              className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[10px] font-medium text-white/80 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
            >
              {job}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
