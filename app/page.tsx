import Link from "next/link";
import "./site.css";

// Landing page of the final project (submitted URL)
export default function Landing() {
  return (
    <main id="wd-landing" className="wd-site mx-auto max-w-3xl px-4 py-12">
      <p className="mb-2 text-sm font-semibold tracking-wide text-red-600 uppercase">
        CS5610 Web Development · Final Project
      </p>
      <h1 className="mb-4 text-4xl font-bold">Kambaz Quizzes</h1>
      <p className="mb-8 text-lg text-neutral-700">
        Kambaz is our class learning management system. This project adds a
        Quizzes section: faculty create, edit, preview, and publish quizzes with
        multiple choice, true/false, and fill-in-the-blank questions; students
        take them and review their graded attempts.
      </p>
      <div className="mb-10 flex flex-wrap gap-3">
        <Link
          id="wd-landing-team-link"
          href="/team"
          className="wd-button wd-button-primary inline-block rounded bg-red-600 px-5 py-2.5 font-medium"
        >
          Team &amp; repositories
        </Link>
        <Link
          id="wd-landing-kambaz-link"
          href="/account/signin"
          className="wd-button wd-button-secondary inline-block rounded border border-solid border-neutral-300 px-5 py-2.5 font-medium"
        >
          Open Kambaz
        </Link>
        <Link
          id="wd-landing-labs-link"
          href="/labs"
          className="wd-button wd-button-secondary inline-block rounded border border-solid border-neutral-300 px-5 py-2.5 font-medium"
        >
          Labs
        </Link>
      </div>
      <h2 className="mb-2 text-xl font-semibold">Try it</h2>
      <ul className="list-disc pl-6 text-neutral-700">
        <li>Faculty: sign in as <code>bruce_banner</code> / <code>banner123</code>, open a course, then Quizzes.</li>
        <li>Student: sign in as <code>iron_man</code> / <code>stark123</code>, or sign up and pick a role.</li>
      </ul>
    </main>
  );
}
