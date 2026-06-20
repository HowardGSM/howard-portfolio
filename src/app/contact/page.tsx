import { Mail, Phone, MapPin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/cv";

export const metadata = {
  title: "Contact — Howard Mugassa",
};

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
        Get in touch
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Contact
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        Open to software development, automation, and systems integration
        opportunities. The fastest way to reach me is email.
      </p>

      <div className="mt-14 grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {channels.map(({ icon: Icon, label, value, href }) => {
          const content = (
            <div className="flex h-full flex-col gap-4 px-1 py-8 sm:px-6">
              <Icon className="h-5 w-5 text-amber" strokeWidth={1.5} />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {label}
                </p>
                <p className="mt-1 text-sm text-foreground">{value}</p>
              </div>
            </div>
          );
          return href ? (
            <a
              key={label}
              href={href}
              className="transition-colors hover:bg-surface"
            >
              {content}
            </a>
          ) : (
            <div key={label}>{content}</div>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Button asChild>
          <a href={`mailto:${profile.email}`}>
            <Mail className="h-4 w-4" /> Email me
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href="/Howard-Mugassa-CV.pdf" download>
            Download CV <Download className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  );
}
