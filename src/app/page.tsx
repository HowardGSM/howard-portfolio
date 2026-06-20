import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profile, stats, experience, projects } from "@/data/cv";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* HERO */}
      <section className="grid grid-cols-1 gap-12 py-20 sm:py-28 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            {profile.location}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-xl text-amber sm:text-2xl">
            {profile.role} — {profile.tagline}
          </p>
          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/projects">
                View projects <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href="/Howard-Mugassa-CV.pdf" download>
                Download CV <Download className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-sm border border-border sm:h-52 sm:w-52">
          <Image
            src="/headshot.png"
            alt={profile.name}
            fill
            sizes="208px"
            className="object-cover grayscale"
            priority
          />
        </div>
      </section>

      {/* TELEMETRY / STATUS CARD — signature element */}
      <section className="border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            System status
          </span>
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> Live
          </span>
        </div>
        <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-5 py-6">
              <div className="font-display text-3xl font-semibold text-foreground">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                {stat.label} · {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE TEASER */}
      <section className="py-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            Experience
          </h2>
          <Link
            href="/about"
            className="font-mono text-xs uppercase tracking-wider text-muted hover:text-amber"
          >
            Full history →
          </Link>
        </div>
        <div className="space-y-8">
          {experience.map((job) => (
            <div
              key={job.company}
              className="grid grid-cols-1 gap-2 border-b border-border pb-8 last:border-none md:grid-cols-[200px_1fr]"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-cyan">
                  {job.period}
                </p>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">
                  {job.role}
                </h3>
                <p className="text-sm text-amber">{job.company}</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {job.points[0]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS TEASER */}
      <section className="py-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            Selected projects
          </h2>
          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-wider text-muted hover:text-amber"
          >
            All projects →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href="/projects"
              className="group border border-border bg-surface p-6 transition-colors hover:border-amber"
            >
              <h3 className="font-display text-lg font-semibold group-hover:text-amber">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
