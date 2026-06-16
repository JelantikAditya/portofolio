import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { siteConfig } from "@/content/site";

const items = [
  { href: siteConfig.socials.github, label: "GitHub", Icon: Github },
  { href: siteConfig.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: siteConfig.socials.twitter, label: "Twitter / X", Icon: Twitter },
  { href: `mailto:${siteConfig.email}`, label: "Email", Icon: Mail },
];

export function Socials({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, Icon }) => {
        const external = href.startsWith("http");
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-all hover:-translate-y-0.5 hover:border-brand-2/50 hover:text-foreground"
            >
              <Icon className="h-5 w-5" aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
