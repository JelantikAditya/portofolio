"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Socials } from "@/components/socials";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      {/* Soft gradient backdrop — accent, not dominant. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-brand-2/20 blur-[120px]" />
        <div className="absolute right-[5%] top-[20%] h-[24rem] w-[24rem] rounded-full bg-brand-3/15 blur-[100px]" />
        <div className="absolute left-[5%] bottom-[5%] h-[24rem] w-[24rem] rounded-full bg-brand-1/15 blur-[100px]" />
      </div>

      <div className="container-content">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.p
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-sm text-muted backdrop-blur"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Available for new projects · {siteConfig.location}
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight"
          >
            Hi, I&apos;m <span className="text-gradient">{siteConfig.name}</span>.
            <br />
            {siteConfig.role}.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-muted">
            {siteConfig.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="#projects" className="btn-primary">
              View projects
            </Link>
            <Link href="#contact" className="btn-secondary">
              Get in touch
            </Link>
            <a href={siteConfig.resumeUrl} download className="btn-secondary">
              <Download className="h-4 w-4" aria-hidden />
              Download CV
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10">
            <Socials />
          </motion.div>
        </motion.div>
      </div>

      <Link
        href="#about"
        aria-label="Scroll to About section"
        className="focus-ring absolute bottom-8 left-1/2 hidden -translate-x-1/2 rounded-full p-2 text-muted sm:block"
      >
        <ArrowDown className="h-6 w-6 animate-float" aria-hidden />
      </Link>
    </section>
  );
}
