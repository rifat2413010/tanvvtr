import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useSiteSection } from "@/hooks/useSiteSection";
import heroBg from "@/assets/hero-tanvir.jpeg";

const HERO_FALLBACK = {
  brand: "Tanvir",
  title: "Crafting Bold Visuals & Digital Experiences",
  subtitle:
    "I'm Tanvir Rifat — a 3D creator and designer building striking brands, immersive visuals, and modern web experiences that leave a lasting impression.",
  primaryCtaLabel: "Start Today",
  primaryCtaHref: "#portfolio",
  secondaryCtaLabel: "Discover How",
  secondaryCtaHref: "#about",
  loginLabel: "Contact",
  beginLabel: "Begin Now",
};

const navLinks = [
  { label: "Home", href: "#home", active: true },
  { label: "About", href: "#about", dropdown: true },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const HeroSectionJack = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { content: c } = useSiteSection("hero", HERO_FALLBACK);

  return (
    <section
      id="home"
      className="relative w-full h-screen overflow-hidden"
      style={{ fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
    >
      {/* Background image */}
      <img
        className="absolute inset-0 w-full h-full object-cover object-center"
        src={heroBg}
        alt="Tanvir Rifat creative hero"
      />
      <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none" />

      {/* Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-5 sm:px-8 py-5">
        {/* Logo */}
        <div className="flex items-center gap-2 text-white font-medium text-base">
          <span className="inline-block w-6 h-6 rounded-full bg-white/90" />
          {c.brand}
        </div>

        {/* Center pill */}
        <div className="liquid-glass hidden md:flex items-center gap-1 rounded-xl px-2 py-2">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`flex items-center gap-0.5 px-3 py-1.5 rounded-md text-sm transition-colors ${
                l.active ? "bg-white/15 text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {l.label}
              {l.dropdown && <ChevronDown size={14} />}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="liquid-glass text-white text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white/5 transition-colors"
          >
            Contact
          </a>
          <a
            href="#portfolio"
            className="bg-white text-black text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white/90 transition-colors"
          >
            {c.beginLabel}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden liquid-glass text-white p-2 rounded-lg"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-[72px] left-4 right-4 z-30 md:hidden liquid-glass rounded-2xl p-4 flex flex-col gap-1">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm ${
                l.active ? "bg-white/15 text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {l.label}
              {l.dropdown && <ChevronDown size={14} />}
            </a>
          ))}
          <div className="flex gap-2 mt-2 pt-3 border-t border-white/10">
            <a
              href="#contact"
              className="flex-1 text-center liquid-glass text-white text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white/5 transition-colors"
            >
              Contact
            </a>
            <a
              href="#portfolio"
              className="flex-1 text-center bg-white text-black text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white/90 transition-colors"
            >
              {c.beginLabel}
            </a>
          </div>
        </div>
      )}

      {/* Hero content (bottom-left) */}
      <div className="absolute bottom-0 left-0 z-20 px-6 sm:px-12 pb-10 sm:pb-16 max-w-2xl">
        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight tracking-tight mb-4">
          {c.title}
        </h1>
        <p className="text-white/60 text-sm leading-relaxed mb-7 max-w-md">
          {c.subtitle}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={c.primaryCtaHref}
            className="bg-white text-black text-sm sm:text-base font-medium px-6 sm:px-7 py-3 rounded-full hover:bg-white/90 transition-colors"
          >
            {c.primaryCtaLabel}
          </a>
          <a
            href={c.secondaryCtaHref}
            className="liquid-glass text-white text-sm sm:text-base font-medium px-6 sm:px-7 py-3 rounded-full hover:bg-white/5 transition-colors"
          >
            {c.secondaryCtaLabel}
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionJack;
