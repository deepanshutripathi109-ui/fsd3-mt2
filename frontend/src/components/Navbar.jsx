const PAGES = ["Dashboard", "Events", "Register", "Registrations"];

export default function Navbar({ page, setPage }) {
  return (
    <header className="nav">
      <div className="brand">
        🎓 Campus<span>Events</span>
      </div>
      <nav aria-label="Primary">
        {PAGES.map((p) => (
          <button
            key={p}
            type="button"
            className={page === p ? "navbtn active" : "navbtn"}
            onClick={() => setPage(p)}
          >
            {p}
          </button>
        ))}
      </nav>
    </header>
  );
}
