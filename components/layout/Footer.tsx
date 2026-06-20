import { SITE, LINKS } from "@/data/links";
import SocialIcons from "@/components/ui/SocialIcons";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-white">
              {SITE.name}
              <span className="text-purple-400">.</span>
            </h3>
            <p className="mt-2 text-sm text-white/50">{SITE.subtitle}</p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/70">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/70">
              Connect
            </h4>
            <SocialIcons size="sm" />
            {LINKS.email && (
              <p className="mt-4 text-sm text-white/40">
                {LINKS.email.replace("mailto:", "")}
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/40">
          © 2026 {SITE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
