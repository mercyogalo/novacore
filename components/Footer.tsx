import Image from "next/image";
import Link from "next/link";
import { LinkedInIcon, TwitterIcon, GitHubIcon } from "@/components/SocialIcons";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { services } from "@/lib/data";

const socials = [
  { icon: LinkedInIcon, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: TwitterIcon, href: "https://twitter.com", label: "Twitter" },
  { icon: GitHubIcon, href: "https://github.com", label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="#home" className="relative mb-6 inline-block h-10 w-32">
              <Image src={BRAND.logo} alt={BRAND.name} fill className="object-contain object-left" />
            </Link>
            <p className="font-body text-sm text-black/70">{BRAND.tagline}</p>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm tracking-wider text-black uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-black/70 transition-colors hover:text-aurora-cyan"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm tracking-wider text-black uppercase">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.title}>
                  <Link
                    href="#services"
                    className="font-body text-sm text-black/70 transition-colors hover:text-aurora-cyan"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm tracking-wider text-black uppercase">
              Connect
            </h4>
            <div className="flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-black transition-all duration-300 hover:border-aurora-cyan hover:text-aurora-cyan"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center font-body text-xs text-black/50">
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
