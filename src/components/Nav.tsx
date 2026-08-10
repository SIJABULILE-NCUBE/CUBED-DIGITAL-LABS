import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-16 py-4
                       bg-panel backdrop-blur-sm
                       border-b border-line">
        <Link to="/" className="flex items-center gap-2.5 font-display font-bold tracking-wide text-[17px]">
          <span className="w-[26px] h-[26px] rounded overflow-hidden shrink-0 shadow-[0_0_12px_rgba(217,181,106,.35)]">
            <img
              src="/cube-logo-crushed.jpg"
              alt="Cubed Digital Labs"
              className="w-full h-full object-cover"
              style={{ mixBlendMode: "screen" }}
            />
          </span>
          CUBED <span className="text-inkDim font-medium">DIGITAL LABS</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-7 list-none">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`text-sm font-medium transition-colors ${
                    pathname === l.to ? "text-ink" : "text-inkDim hover:text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle compact />
          <Link to="/contact" className="bg-blue text-white px-[18px] py-[9px] rounded text-sm font-semibold">
            Start a project
          </Link>
        </div>

        <button
          className="md:hidden flex items-center justify-center w-[38px] h-[38px] rounded-md border border-line text-ink"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden fixed top-[70px] left-4 right-4 z-40 flex flex-col gap-0.5 p-3.5 rounded-2xl
                         bg-panel border border-line
                         backdrop-blur-sm shadow-[0_12px_40px_rgba(0,0,0,.5),0_0_30px_rgba(37,99,235,.10)]">
          <Link to="/" onClick={() => setOpen(false)} className={`px-3 py-3.5 rounded-lg text-[15px] font-medium ${pathname === "/" ? "text-ink bg-white/5" : "text-inkDim"}`}>Home</Link>
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`px-3 py-3.5 rounded-lg text-[15px] font-medium ${pathname === l.to ? "text-ink bg-white/5" : "text-inkDim"}`}
            >
              {l.label}
            </Link>
          ))}
          <div className="flex justify-center py-2">
            <ThemeToggle />
          </div>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-1.5 px-3 py-3.5 rounded-lg text-center font-semibold bg-blue text-white"
          >
            Start a project
          </Link>
        </div>
      )}
    </>
  );
}
