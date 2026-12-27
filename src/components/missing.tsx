export function NotFoundView() {
  return (
    <main className="nj-container" style={{ padding: "72px 24px" }}>
      <div className="nj-empty" style={{ maxWidth: 460, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, marginBottom: 10 }}>404 · Page not found</h1>
        <p className="nj-muted" style={{ marginBottom: 18 }}>The route you requested does not exist on NetJabiru.</p>
        <a href="/" className="nj-btn nj-btn-primary">Back to directory</a>
      </div>
    </main>
  );
}
