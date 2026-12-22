import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site-shell";
import { RESEARCH_NOTES } from "@/lib/research";

export const Route = createFileRoute("/research/")({ component: Research });

function Research() {
  return (
    <Shell>
      <main className="mx-auto max-w-7xl px-5 py-16">
        <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Research & insights</p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight">Notes you can argue with.</h1>
        <p className="mt-4 max-w-2xl text-muted">Outlooks are opinion and method. They are not advice, signals, or an invitation to deal.</p>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {RESEARCH_NOTES.map((note) => (
            <li key={note.slug} className="grid gap-2 py-6 md:grid-cols-12">
              <p className="text-[11px] tracking-[0.16em] text-gold uppercase md:col-span-3">{note.kicker}</p>
              <div className="md:col-span-9">
                <h2 className="font-display text-2xl font-semibold">
                  <Link to="/research/$slug" params={{ slug: note.slug }} className="hover:text-gold">
                    {note.title}
                  </Link>
                </h2>
                <p className="mt-2 text-muted">{note.summary}</p>
                <Link
                  to="/research/$slug"
                  params={{ slug: note.slug }}
                  className="mt-3 inline-block text-[12px] tracking-[0.16em] text-gold uppercase"
                >
                  Read the note
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </Shell>
  );
}
