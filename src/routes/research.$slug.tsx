import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site-shell";
import { researchNote } from "@/lib/research";

export const Route = createFileRoute("/research/$slug")({ component: ResearchNotePage });

function ResearchNotePage() {
  const { slug } = Route.useParams();
  const note = researchNote(slug);

  if (!note) {
    return (
      <Shell>
        <main className="mx-auto max-w-3xl px-5 py-16">
          <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Research</p>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight">Note not found.</h1>
          <Link to="/research" className="mt-6 inline-block text-gold">
            Back to research
          </Link>
        </main>
      </Shell>
    );
  }

  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-[11px] tracking-[0.28em] text-gold uppercase">{note.kicker}</p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight">{note.title}</h1>
        <p className="mt-4 text-lg text-muted">{note.summary}</p>
        <div className="mt-10 space-y-5 text-muted">
          {note.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted">Opinion and method only. Not advice, not a signal, and not an invitation to deal.</p>
        <Link to="/research" className="mt-8 inline-block text-[12px] tracking-[0.16em] text-gold uppercase">
          All notes
        </Link>
      </main>
    </Shell>
  );
}
