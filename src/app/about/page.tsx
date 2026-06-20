import { Badge } from "@/components/ui/badge";
import { profile, experience, education, skills, languages } from "@/data/cv";

export const metadata = {
  title: "About — Howard Mugassa",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
        Profile
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        About
      </h1>
      <p className="mt-6 max-w-2xl leading-relaxed text-muted">
        {profile.summary}
      </p>

      {/* EXPERIENCE */}
      <section className="mt-20">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          Experience
        </h2>
        <div className="mt-8 space-y-12">
          {experience.map((job) => (
            <div
              key={job.company}
              className="grid grid-cols-1 gap-3 border-t border-border pt-6 md:grid-cols-[200px_1fr]"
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
                <ul className="mt-3 space-y-2">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="mt-20">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          Education
        </h2>
        <div className="mt-8 space-y-6">
          {education.map((ed) => (
            <div
              key={ed.school}
              className="grid grid-cols-1 gap-2 border-t border-border pt-6 md:grid-cols-[200px_1fr]"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-cyan">
                  {ed.period}
                </p>
                <p className="mt-1 text-sm text-muted">{ed.location}</p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold">
                  {ed.school}
                </h3>
                <p className="mt-1 text-sm text-muted">{ed.credential}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-amber">
                  {ed.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS + LANGUAGES */}
      <section className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-[1fr_240px]">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight">
            Skills
          </h2>
          <div className="mt-8 space-y-6">
            {skills.map((group) => (
              <div key={group.group} className="border-t border-border pt-4">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {group.group}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight">
            Languages
          </h2>
          <div className="mt-8 space-y-4">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between border-t border-border pt-4"
              >
                <span className="text-sm text-foreground">{lang.name}</span>
                <span className="font-mono text-xs uppercase tracking-wider text-cyan">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
