import Link from "next/link";
import Image from "next/image";

export default function FinalCTA() {
  return (
    <section className="relative h-[480px] overflow-hidden bg-black px-5 text-center text-white">
      {/* Background */}
      <div className="absolute left-1/2 top-[20px] w-[max(1200px,100%)] -translate-x-1/2">
        {/* Grid Image */}
        <Image
          src="/images/cta-bg.png"
          alt=""
          width={1400}
          height={900}
          priority
          draggable={false}
          className="relative h-auto w-full opacity-90"
        />

        {/* Stronger Glow starting from top of the arc */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(
                ellipse 60% 68% at 50% 2%,
                rgba(110, 95, 255, 0.7) 0%,
                rgba(80, 65, 230, 0.45) 20%,
                rgba(55, 45, 180, 0.22) 45%,
                transparent 76%
              )
            `,
            clipPath: "ellipse(68% 100% at 50% 100%)",
          }}
        />
      </div>

      {/* Bottom Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[220px]"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 45%, #000 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-20 pt-[135px]">
        <h2 className="text-[34px] font-medium leading-[1.2] tracking-[-0.02em] sm:text-[46px]">
          Your next role is <br />
          already looking for you
        </h2>

        <p className="mt-3 text-sm text-white/60 sm:text-[15px]">
          Build a profile in three minutes. The matches start arriving tomorrow
          morning.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/register"
            className="rounded-lg bg-white px-[18px] py-3 text-sm font-semibold text-black"
          >
            Create a free account
          </Link>

          <Link
            href="#pricing"
            className="rounded-lg border border-white/15 bg-[#0e0c16] px-[18px] py-3 text-sm font-semibold"
          >
            View pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
