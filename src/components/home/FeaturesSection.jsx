import {
  Magnifier,
  ChartLine,
  SquareChartColumn,
  Bookmark,
  LayoutHeaderCursor,
  FileText,
  NutHex,
  ArrowUpRight,
} from "@gravity-ui/icons";

const features = [
  {
    id: 1,
    title: "Smart Search",
    description: "Find your ideal job with advanced filters.",
    Icon: Magnifier,
  },
  {
    id: 2,
    title: "Salary Insights",
    description: "Get real salary data to negotiate confidently.",
    Icon: ChartLine,
  },
  {
    id: 3,
    title: "Top Companies",
    description: "Apply to vetted companies that are hiring.",
    Icon: SquareChartColumn,
  },
  {
    id: 4,
    title: "Saved Jobs",
    description: "Manage apps and favorites on your dashboard.",
    Icon: Bookmark,
  },
  {
    id: 5,
    title: "One-Click Apply",
    description: "Simplify your job applications for an easier process!",
    Icon: LayoutHeaderCursor,
  },
  {
    id: 6,
    title: "Resume Builder",
    description: "Create professional resumes with modern templates.",
    Icon: FileText,
  },
  {
    id: 7,
    title: "Skill-Based Matching",
    description: "Discover jobs that match your skills and experience.",
    Icon: NutHex,
  },
  {
    id: 8,
    title: "Career Growth Resources",
    description: "Boost your career with quick interview tips.",
    Icon: ArrowUpRight,
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative bg-[#151515] px-5 py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          {/* Section Label */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-sm bg-violet-500" />

            <p className="text-xs font-medium tracking-[0.12em] text-white/70">
              FEATURES JOB
            </p>

            <span className="h-1.5 w-1.5 rounded-sm bg-violet-500" />
          </div>

          {/* Main Heading */}
          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[36px]">
            Everything you need
            <br />
            to succeed
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-10">
          {features.map(({ id, title, description, Icon }) => (
            <div key={id} className="group flex items-start gap-4">
              {/* Icon Box */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-gradient-to-br from-black to-[#202020] text-fuchsia-300 transition-all duration-300 group-hover:border-violet-500/40 group-hover:text-violet-300">
                <Icon width={24} height={24} className="shrink-0" />
              </div>

              {/* Feature Information */}
              <div className="flex flex-col gap-2 pt-0.5">
                <h3 className="text-base font-medium leading-snug text-white">
                  {title}
                </h3>

                <p className="text-sm leading-relaxed text-white/55">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
