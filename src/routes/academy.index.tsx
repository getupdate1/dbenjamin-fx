import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site-shell";
import { ACADEMY_MODULES } from "@/lib/academy";

export const Route = createFileRoute("/academy/")({ component: Academy });

function Academy() {
  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-5 py-16">
        <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Academy</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl font-semibold tracking-tight">Financial literacy, not a signal room.</h1>
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {ACADEMY_MODULES.map((mod) => (
            <li key={mod.slug} className="rounded-2xl border border-line p-6">
              <p className="font-mono text-gold">{mod.n}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold">
                <Link to="/academy/$slug" params={{ slug: mod.slug }} className="hover:text-gold">
                  {mod.title}
                </Link>
              </h2>
              <p className="mt-2 text-muted">{mod.summary}</p>
              <Link
                to="/academy/$slug"
                params={{ slug: mod.slug }}
                className="mt-4 inline-block text-[12px] tracking-[0.16em] text-gold uppercase"
              >
                Open the lesson
              </Link>
            </li>
          ))}
        </ol>
        <Link to="/signup" className="mt-10 inline-block rounded-full bg-gold px-5 py-3 text-sm font-medium text-bg">Open a research account</Link>
      </main>
    </Shell>
  );
}
