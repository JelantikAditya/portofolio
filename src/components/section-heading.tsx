import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gradient">
        {eyebrow}
      </p>
      <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
      {description ? <p className="mt-4 text-base text-muted">{description}</p> : null}
    </Reveal>
  );
}
