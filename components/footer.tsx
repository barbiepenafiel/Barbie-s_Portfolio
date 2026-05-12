import Link from "next/link";
import { navLinks, profile, socialLinks } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/80">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900">{profile.name}</p>
            <p className="text-sm text-slate-600">{profile.headline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-600 transition hover:text-slate-900"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map((item) => {
              const isExternal = item.href.startsWith("http");
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/70 bg-white text-slate-700 transition hover:text-slate-900"
                >
                  <item.icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-slate-200/70 pt-6 text-xs text-slate-500">
          <span>Copyright {new Date().getFullYear()} {profile.name}.</span>
          <span className="h-0.5 w-16 rounded-full bg-yellow-400" />
        </div>
      </div>
    </footer>
  );
}
