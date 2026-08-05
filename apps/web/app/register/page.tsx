export default function RegisterPage() {
  return (
    <main className="container narrow">
      <span className="pill">Account bootstrap</span>
      <h1>Create your JobPilot Germany account</h1>
      <p className="muted">
        Registration creates a private user profile, an individual workspace, an
        owner membership, and required privacy and AI-processing consent
        records.
      </p>
      <form className="form" aria-label="Create account form">
        <label>
          Full name
          <input name="fullName" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Workspace name
          <input
            name="organizationName"
            placeholder="My job search workspace"
          />
        </label>
        <label className="checkbox">
          <input name="acceptedPrivacyPolicy" type="checkbox" required />I
          accept the privacy policy.
        </label>
        <label className="checkbox">
          <input name="acceptedAiProcessing" type="checkbox" required />I
          consent to AI processing for CV and job-search workflows.
        </label>
        <button className="button" type="submit">
          Continue
        </button>
      </form>
    </main>
  );
}
