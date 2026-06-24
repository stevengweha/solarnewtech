"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Menu, X } from "lucide-react";
import { clsx } from "clsx";

const links = [
  { href: "/",          label: "Accueil" },
  { href: "/produits",  label: "Produits" },
  { href: "/a-propos",  label: "À propos" },
  { href: "/faq",       label: "FAQ" },
  { href: "/contact",   label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 shadow-lg"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-solar-500 rounded-lg flex items-center justify-center
                          group-hover:bg-solar-400 transition-colors">
            <Sun className="w-5 h-5 text-slate-950" />
          </div>
          <span className="font-display text-xl font-bold text-white">
            Solar<span className="text-solar-400">NewTech</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={clsx(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === href
                    ? "text-solar-400 bg-solar-500/10"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/contact" className="btn-primary text-sm py-2">
            Demander un devis
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-slate-400 hover:text-white"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-slate-950/98 border-t border-slate-800 px-4 py-4 space-y-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={clsx(
                "block px-4 py-3 rounded-lg text-sm font-medium",
                pathname === href
                  ? "text-solar-400 bg-solar-500/10"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              )}
            >
              {label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}
            className="btn-primary w-full justify-center mt-2 text-sm">
            Demander un devis
          </Link>
        </div>
      )}
    </header>
  );
}
