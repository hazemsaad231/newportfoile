import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Send } from "lucide-react";

const LINKS = ["home", "about", "experience", "projects", "contact"];
const WHATSAPP = "https://wa.me/201062588052";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS
      .map(id => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => { if (e.key === "Escape") setIsOpen(false); };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#06060b]/80 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <nav className="section-container flex items-center justify-between gap-4">

        {/* ===== Logo ===== */}
        <a href="#home" className="group flex items-center gap-3" aria-label="Home">
          <span className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-primary via-purple-600 to-indigo-900
                           flex items-center justify-center border border-white/15
                           shadow-glow-sm group-hover:shadow-glow transition-all duration-300 group-hover:scale-105">
            <span className="font-display text-lg font-bold tracking-tight text-white">HM</span>
          </span>
          <span className="hidden sm:block leading-tight">
            <span className="block font-display text-white font-semibold tracking-tight text-[15px]">
              Hazem Mahisin
            </span>
            <span className="block text-[11px] font-mono text-slate-400">
              Software &amp; Full-Stack
            </span>
          </span>
        </a>

        {/* ===== Desktop links ===== */}
        <ul className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.08] rounded-full p-1.5 backdrop-blur-xl shadow-glass">
          {LINKS.map(link => (
            <li key={link}>
              <a
                href={`#${link}`}
                className={`relative block px-4 lg:px-5 py-2 rounded-full text-sm font-medium capitalize transition-colors duration-300 ${
                  active === link ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {active === link && (
                  <motion.span
                    layoutId="activeNavLink"
                    className="absolute inset-0 bg-gradient-to-r from-primary to-purple-600 rounded-full -z-10 shadow-glow-sm"
                    transition={{ type: "spring", stiffness: 480, damping: 34 }}
                  />
                )}
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* ===== CTA + burger ===== */}
        <div className="flex items-center gap-3">
          <motion.a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full
                       bg-white/[0.04] border border-primary/50 text-white text-sm font-medium
                       hover:bg-primary hover:border-primary hover:shadow-glow-sm
                       transition-all duration-300 backdrop-blur-md"
          >
            <Send size={15} />
            Let&apos;s Talk
          </motion.a>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            className="md:hidden w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center
                       text-white hover:border-primary/60 transition-colors backdrop-blur-md"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>
    </header>

      {/* ===== Mobile menu (خارج الـ header عشان backdrop-blur ما يقصّش الـ fixed) ===== */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="md:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="md:hidden fixed top-0 right-0 bottom-0 w-[80%] max-w-xs z-[70]
                         bg-[#090912] border-l border-white/10 shadow-2xl shadow-black flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-5 border-b border-white/[0.08]">
                <span className="font-display text-white font-semibold tracking-tight">Navigation</span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center
                             text-slate-300 hover:text-white hover:border-primary/60 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <ul className="flex flex-col gap-1.5 p-4">
                {LINKS.map((link, i) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 + i * 0.05 }}
                  >
                    <a
                      href={`#${link}`}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3 rounded-xl capitalize text-sm font-medium transition-all duration-300 ${
                        active === link
                          ? "bg-gradient-to-r from-primary to-purple-600 text-white shadow-glow-sm"
                          : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto p-4 border-t border-white/[0.08]">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full
                             bg-gradient-to-r from-primary to-purple-600 text-white text-sm font-semibold
                             shadow-glow-sm hover:opacity-95 transition-opacity"
                >
                  <Send size={16} />
                  Let&apos;s Talk
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
