import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container">
      <span className="pill">Milestone 1</span>
      <h1>JobPilot Germany</h1>
      <p className="muted">
        A truthful, explainable AI job-search copilot for international
        professionals applying in Germany.
      </p>
      <Link className="button" href="/dashboard">
        Open dashboard
      </Link>
    </main>
  );
}
