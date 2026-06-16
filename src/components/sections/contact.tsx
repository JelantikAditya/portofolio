import { Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";
import { Socials } from "@/components/socials";
import { siteConfig } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a project in mind, a role to fill, or just want to chat? Drop me a message."
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[1fr,1.3fr] lg:items-start">
          <Reveal from="right" className="space-y-6">
            <p className="text-base leading-relaxed text-muted">
              I&apos;m currently open to freelance projects and full-time opportunities. I
              usually reply within a day.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="focus-ring flex items-center gap-3 rounded-xl text-foreground hover:text-brand-2"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-2">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                {siteConfig.email}
              </a>
              <p className="flex items-center gap-3 text-muted">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-2">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                {siteConfig.location}
              </p>
            </div>

            <div className="pt-2">
              <p className="mb-3 text-sm font-medium text-muted">Find me online</p>
              <Socials />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
