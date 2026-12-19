import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type NavItem = { key: string; label: string; to: string; hash: boolean };

const NAV: NavItem[] = [
  { key: "home", label: "Home", to: "/#home", hash: true },
  { key: "gallery", label: "Gallery", to: "/gallery", hash: false },
  { key: "tickets", label: "Tickets", to: "/#tickets", hash: true },
  { key: "about", label: "About", to: "/#about", hash: true },
  { key: "contact", label: "Contact", to: "/#contact", hash: true },
];

const Header = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const active =
    location.pathname === "/gallery"
      ? "gallery"
      : location.hash.replace("#", "") || "home";

  useEffect(() => setOpen(false), [location]);

  const linkClass = (key: string) =>
    `relative text-sm font-medium uppercase tracking-wider transition-colors duration-200 ${
      active === key ? "text-white" : "text-white/60 hover:text-white"
    }`;

  const renderLink = (item: NavItem, className: string) =>
    item.hash ? (
      <HashLink smooth to={item.to} className={className}>
        {item.label}
      </HashLink>
    ) : (
      <Link to={item.to} className={className}>
        {item.label}
      </Link>
    );

  return (
    <header className="sticky top-0 z-50 w-full bg-club-dark/95 text-white backdrop-blur supports-[backdrop-filter]:bg-club-dark/85">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="text-base font-bold uppercase tracking-[0.2em] sm:text-lg"
        >
          Hopkinton Car Club
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <li key={item.key} className="relative py-1">
              {renderLink(item, linkClass(item.key))}
              {active === item.key && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-0.5 left-0 right-0 h-px bg-white"
                />
              )}
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-5 bg-white transition-transform duration-200 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-5 bg-white transition-transform duration-200 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            {NAV.map((item) => (
              <li key={item.key}>
                {renderLink(item, `block px-5 py-4 sm:px-8 ${linkClass(item.key)}`)}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
