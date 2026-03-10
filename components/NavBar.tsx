export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-black px-6 py-2">
      <span className="text-xs tracking-widest text-neutral-100">CIRCUIT AVE</span>
      <ul className="flex gap-6 list-none m-0 p-0">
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
              className="text-xs tracking-widest text-neutral-100 hover:text-white transition-colors no-underline"
              style={{ textDecoration: "none" }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
