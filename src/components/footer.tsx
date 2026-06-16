import Link from "next/link";
import { navLinks, siteConfig } from "@/content/site";
import { Socials } from "@/components/socials";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container-content">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          <div className="text-center md:text-left">
            <Link href="/#hero" className="focus-ring rounded font-display text-lg font-bold">
              <span className="text-gradient">{siteConfig.name.split(" ")[0]}</span>
              <span className="text-foreground">.dev</span>
            </Link>
            <p className="mt-2 max-w-xs text-sm text-muted">{siteConfig.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${link.href}`}
                    className="focus-ring rounded text-sm text-muted hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Socials />
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
