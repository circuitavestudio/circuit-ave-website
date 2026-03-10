export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center bg-black px-6 py-2">
      {/* Brand name — left, monoscript font */}
      <span className="font-monoscript text-xs tracking-widest text-neutral-100 shrink-0">
        CIRCUIT AVE
      </span>

      {/* Nav links — centered in the full nav width */}
      <ul className="flex-1 flex justify-center gap-6 list-none m-0 p-0">
        {[
          { label: "ABOUT", href: "#" },
          { label: "EVENTS", href: "#" },
          { label: "GALLERY", href: "#" },
          { label: "PLAYER", href: "#player" }, // TODO: replace with real audio player URL
          { label: "SESSIONS", href: "#" },
          { label: "STORE", href: "#" },
        ].map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="text-xs tracking-widest text-neutral-100 hover:text-white transition-colors"
              style={{ textDecoration: "none" }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* Invisible spacer mirrors the brand width to keep links truly centered */}
      <span
        className="font-monoscript text-xs tracking-widest text-transparent select-none shrink-0"
        aria-hidden="true"
      >
        CIRCUIT AVE
      </span>
    </nav>
  );
}
