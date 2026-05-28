export default function Home() {
  return (
    <main style={{ fontFamily: "monospace", padding: "2rem" }}>
      <h1>Clerk Backend API</h1>
      <p>Available endpoints:</p>
      <ul>
        <li><code>GET  /api/health</code> — health check (public)</li>
        <li><code>POST /api/auth/token</code> — verify a session token (public)</li>
        <li><code>GET  /api/user/me</code> — get current user (requires auth)</li>
      </ul>
    </main>
  );
}
