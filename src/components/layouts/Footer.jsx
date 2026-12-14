import Link from "next/link";
import { FaFacebookF, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";

const footerColumns = [
  {
    title: "Product",
    links: [
      { name: "Job discovery", href: "/jobs" },
      { name: "Worker AI", href: "/worker-ai" },
      { name: "Companies", href: "/companies" },
      { name: "Salary data", href: "/salary" },
    ],
  },
  {
    title: "Navigations",
    links: [
      { name: "Help center", href: "/help" },
      { name: "Career library", href: "/career-library" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Brand Guideline", href: "/brand-guideline" },
      { name: "Newsroom", href: "/newsroom" },
    ],
  },
];

const socials = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    Icon: FaFacebookF,
    hover: "hover:bg-[#1877F2]",
  },
  {
    name: "X",
    href: "https://x.com",
    Icon: FaXTwitter,
    hover: "hover:bg-white hover:text-black",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    Icon: FaLinkedinIn,
    hover: "hover:bg-[#0A66C2]",
  },
];

const Footer = () => {
  return (
    <footer className="min-h-[264px] border-t border-white/10 bg-black text-gray-400">
      <div className="mx-auto flex min-h-[264px] max-w-[1400px] flex-col justify-between px-5 py-8 sm:px-8 lg:px-[38px]">
        {/* Top Section */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-0">
          {/* Brand Section */}
          <div>
            <Link
              href="/"
              className="inline-flex text-3xl font-extrabold tracking-tight"
            >
              <span className="text-blue-500">hire</span>
              <span className="text-orange-500">loop</span>
            </Link>

            <p className="mt-6 max-w-[270px] text-xs leading-[22px] text-[#555555]">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>
          </div>

          {/* Footer Columns */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-5 text-[13px] font-medium text-violet-400">
                {column.title}
              </h3>

              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-xs text-gray-500 transition-colors duration-200 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {socials.map(({ name, href, Icon, hover }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-md bg-[#111111] text-base text-gray-400 transition-all duration-200 hover:-translate-y-1 hover:text-white ${hover}`}
              >
                <Icon />
              </a>
            ))}
          </div>

          {/* Copyright & Policy */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] text-[#555555]">
            <p>Copyright © {new Date().getFullYear()} HireLoop</p>

            <Link href="/terms" className="transition hover:text-white">
              Terms & Policy
            </Link>

            <Link href="/privacy" className="transition hover:text-white">
              Privacy Guideline
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
