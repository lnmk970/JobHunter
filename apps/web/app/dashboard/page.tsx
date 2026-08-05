import { databaseEntities } from "@jobpilot/database";
import { Card } from "@jobpilot/ui";

const milestones = [
  "Authentication foundation",
  "Organization workspace",
  "Database model",
  "Basic dashboard",
  "CI checks",
];

export default function DashboardPage() {
  return (
    <main className="container">
      <span className="pill">JobPilot Germany</span>
      <h1>Founder dashboard</h1>
      <p className="muted">
        Milestone 1 establishes the secure monorepo foundation before CV parsing
        or job matching begins.
      </p>
      <div className="grid">
        {milestones.map((item) => (
          <Card key={item}>
            <h2>{item}</h2>
            <p className="muted">
              Ready for implementation hardening and Supabase configuration.
            </p>
          </Card>
        ))}
      </div>
      <h2>Milestone 1 database entities</h2>
      <ul>
        {databaseEntities.map((entity) => (
          <li key={entity.table}>
            <strong>{entity.table}</strong>: {entity.purpose}
          </li>
        ))}
      </ul>
    </main>
  );
}
