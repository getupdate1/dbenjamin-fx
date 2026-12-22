import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site-shell";
import { academyModule } from "@/lib/academy";

export const Route = createFileRoute("/academy/$slug")({ component: AcademyLessonPage });

function AcademyLessonPage() {
  const { slug } = Route.useParams();
  const lesson = academyModule(slug);

  if (!lesson) {
    return (
      <Shell>
        <main className="mx-auto max-w-3xl px-5 py-16">
          <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Academy</p>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight">Lesson not found.</h1>
          <Link to="/academy" className="mt-6 inline-block text-gold">
            Back to the academy
          </Link>
        </main>
      </Shell>
    );
  }

  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-5 py-16">
        <p className="font-mono text-gold">{lesson.n}</p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight">{lesson.title}</h1>
        <p className="mt-4 text-lg text-muted">{lesson.summary}</p>
        <div className="mt-10 space-y-5 text-muted">
          {lesson.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Link to="/academy" className="mt-10 inline-block text-[12px] tracking-[0.16em] text-gold uppercase">
          All lessons
        </Link>
      </main>
    </Shell>
  );
}
