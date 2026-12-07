import { useState } from "react";
import { profile } from "../data/portfolio.js";

const links = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="glass fixed top-0 z-40 w-full border-b border-line">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#top" className="font-display text-lg font-bold">{profile.initials}</a>
        <ul className="hidden items-center gap-7 text-sm text-mist md:flex">
          {links.map((l) => (
            <li key={l}><a className="transition hover:text-snow" href={`#${l.toLowerCase()}`}>{l}</a></li>
          ))}
          <li><a className="btn btn-ghost !py-2" href={profile.resume} download>Download resume</a></li>
        </ul>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul className="flex flex-col gap-4 border-t border-line px-6 py-4 text-mist md:hidden">
          {links.map((l) => (
            <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`}>{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
