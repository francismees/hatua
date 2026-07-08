import Link from "next/link";
import { Building2, GraduationCap, Presentation, ShieldCheck, Smartphone } from "lucide-react";
import { HatuaLogo } from "../components/hatua-logo";

const dashboards = [
  {
    href: "/director",
    title: "Director",
    description: "School command center for Jemadel Cuddles",
    icon: Building2
  },
  {
    href: "/teacher",
    title: "Teacher Web",
    description: "Seated planning surface for Ms. Sarah",
    icon: Presentation
  },
  {
    href: "/internal",
    title: "Internal",
    description: "Hatua billing support only",
    icon: ShieldCheck,
    internal: true
  }
];

const mobileApps = [
  {
    href: "/parent-app/",
    title: "Parent App",
    description: "Sarah Mwangi following Leo's day — Feed, Growth, Inbox, School",
    icon: Smartphone
  },
  {
    href: "/teacher-app/",
    title: "Teacher App",
    description: "Ms. Sarah's classroom capture tool — Today, Capture, Class, Inbox",
    icon: GraduationCap
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#EEF5F8] px-4 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-center">
        <div className="mb-10">
          <HatuaLogo />
        </div>
        <section className="rounded-3xl border border-[#E3E9F1] bg-white p-8 shadow-[0_1px_2px_rgba(20,35,61,0.04),0_12px_32px_rgba(20,35,61,0.06)] md:p-10">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex rounded-full bg-[#EEF5F8] px-3 py-1 text-sm font-semibold text-[#1E3C72]">
              Demo environment · One shared data world
            </div>
            <h1 className="text-3xl font-semibold text-[#14233D] md:text-4xl">
              Every Hatua surface, one school day.
            </h1>
            <p className="mt-4 text-lg leading-8 text-[#4B5F7A]">
              Explore all five Hatua experiences around Jemadel Cuddles nursery. What the teacher captures is exactly
              what the parent sees and what the director oversees — one consistent world across web and mobile.
            </p>
          </div>

          <h2 className="mt-10 text-xs font-semibold uppercase tracking-wide text-[#6B7A93]">Web dashboards</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {dashboards.map((d) => {
              const Icon = d.icon;
              return (
                <Link
                  key={d.href}
                  className={
                    d.internal
                      ? "hatua-focus rounded-xl border border-[#B42318]/20 p-4 transition hover:border-[#B42318] hover:bg-[#B42318]/10"
                      : "hatua-focus rounded-xl border border-[#D9E4EA] p-4 transition hover:border-[#3B93B0] hover:bg-[#EEF5F8]"
                  }
                  href={d.href}
                >
                  <Icon className="mb-3 h-5 w-5 text-[#3B93B0]" />
                  <div className="font-semibold text-[#14233D]">{d.title}</div>
                  <div className="mt-1 text-sm text-[#4B5F7A]">{d.description}</div>
                </Link>
              );
            })}
          </div>

          <h2 className="mt-8 text-xs font-semibold uppercase tracking-wide text-[#6B7A93]">Mobile apps</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {mobileApps.map((m) => {
              const Icon = m.icon;
              return (
                <a
                  key={m.href}
                  className="hatua-focus group rounded-xl border border-[#D9E4EA] bg-[linear-gradient(135deg,rgba(30,60,114,0.04)_0%,rgba(59,147,176,0.06)_100%)] p-4 transition hover:border-[#3B93B0] hover:bg-[#EEF5F8]"
                  href={m.href}
                >
                  <Icon className="mb-3 h-5 w-5 text-[#1E3C72]" />
                  <div className="font-semibold text-[#14233D]">{m.title}</div>
                  <div className="mt-1 text-sm text-[#4B5F7A]">{m.description}</div>
                  <div className="mt-3 text-xs font-semibold text-[#3B93B0]">
                    Runs in the browser · best on a phone →
                  </div>
                </a>
              );
            })}
          </div>

          <p className="mt-8 text-sm text-[#6B7A93]">
            Demo data only — no real families, children, or payments. Bumblebees Nursery appears as a second school on
            the internal surface.
          </p>
        </section>
      </div>
    </main>
  );
}
