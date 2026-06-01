import Link from "next/link";
import { HatuaLogo } from "../components/hatua-logo";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] px-4 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-center">
        <div className="mb-10">
          <HatuaLogo />
        </div>
        <section className="rounded-xl border border-[#D9E4EA] bg-white p-8 shadow-sm md:p-10">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex rounded-full bg-[#EEF5F8] px-3 py-1 text-sm font-semibold text-[#1E3C72]">
              Dashboard web shell
            </div>
            <h1 className="text-3xl font-semibold text-[#14233D] md:text-4xl">
              Hatua school operations start here.
            </h1>
            <p className="mt-4 text-lg leading-8 text-[#4B5F7A]">
              This web app will serve teacher web, director, and Hatua internal admin surfaces from one Next.js codebase with role-based routing.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Link className="hatua-focus rounded-lg border border-[#D9E4EA] p-4 transition hover:border-[#3B93B0] hover:bg-[#EEF5F8]" href="/director">
              <div className="font-semibold text-[#14233D]">Director</div>
              <div className="mt-1 text-sm text-[#4B5F7A]">School command center</div>
            </Link>
            <Link className="hatua-focus rounded-lg border border-[#D9E4EA] p-4 transition hover:border-[#3B93B0] hover:bg-[#EEF5F8]" href="/teacher">
              <div className="font-semibold text-[#14233D]">Teacher Web</div>
              <div className="mt-1 text-sm text-[#4B5F7A]">Seated planning surface</div>
            </Link>
            <Link className="hatua-focus rounded-lg border border-[#B42318]/20 p-4 transition hover:border-[#B42318] hover:bg-[#B42318]/10" href="/internal">
              <div className="font-semibold text-[#14233D]">Internal</div>
              <div className="mt-1 text-sm text-[#4B5F7A]">Hatua billing support only</div>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

