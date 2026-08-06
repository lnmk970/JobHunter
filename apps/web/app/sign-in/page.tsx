export default function SignInPage() {
  return (
    <main className="container narrow">
      <span className="pill">Secure access</span>
      <h1>Sign in to JobPilot Germany</h1>
      <p className="muted">
        Sign in will use Supabase Auth. Protected pages should redirect here
        with a safe return path, and authenticated users should be sent back to
        the dashboard.
      </p>
      <form className="form" aria-label="Sign in form">
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <button className="button" type="submit">
          Send magic link
        </button>
      </form>
    </main>
  );
}
