import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/cv";

export const metadata = {
  title: "Projects — Howard Mugassa",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
        Build log
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Projects
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        Systems built to replace manual, repetitive work with automated,
        API-driven workflows.
      </p>

      <div className="mt-16 space-y-16">
        {projects.map((project, i) => (
          <article
            key={project.slug}
            className="grid grid-cols-1 gap-6 border-t border-border pt-10 md:grid-cols-[80px_1fr]"
          >
            <div className="font-mono text-sm text-muted">
              {String(i + 1).padStart(2, "0")}
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                {project.title}
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">
                {project.longDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>

              <div className="mt-6 border border-border bg-surface p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Impact
                </p>
                <ul className="mt-2 space-y-1.5">
                  {project.impact.map((line) => (
                    <li
                      key={line}
                      className="flex gap-2 text-sm leading-relaxed text-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
