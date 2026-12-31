import { NavLink } from "react-router";
import { NavIcon, ThemeIcon } from "./Icons";

const links = [
  { label: "Home", href: "/", icon: "home" },
  { label: "About", href: "/about", icon: "about" },
  { label: "Stack", href: "/stack", icon: "stack" },
  { label: "Projects", href: "/projects", icon: "projects" },
  { label: "Contact", href: "/contact", icon: "contact" },
];

export default function FloatingNavigation({ theme, onToggleTheme }) {
  return (
    <>
      <div className="bottom-fade pointer-events-none fixed inset-x-0 bottom-0 z-20 h-28" />
      <div className="floating-nav fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3">
        <nav
          aria-label="Main navigation"
          className="floating-nav-group flex items-center gap-1 rounded-full bg-white/95 p-2 shadow-[0_8px_30px_rgba(48,48,66,0.12)] backdrop-blur-md"
        >
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.href}
              aria-label={link.label}
              className={({ isActive }) =>
                `grid h-12.5 w-12.5 place-items-center rounded-full transition ${isActive ? "bg-[#f0f0f4] text-[#4a4a59]" : "text-[#9b9ba7] hover:bg-[#f6f6f8] hover:text-[#4a4a59]"}`
              }
            >
              <NavIcon name={link.icon} />
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          aria-pressed={theme === "dark"}
          className="theme-toggle grid h-12.5 w-12.5 place-items-center rounded-full bg-white/95 text-[#9b9ba7] shadow-[0_8px_30px_rgba(48,48,66,0.12)] backdrop-blur-md transition hover:bg-[#f6f6f8] hover:text-[#4a4a59]"
        >
          <ThemeIcon theme={theme} />
        </button>
      </div>
    </>
  );
}
