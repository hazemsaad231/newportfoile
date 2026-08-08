import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Send } from "lucide-react";

const LINKS = ["home", "about", "experience", "projects", "contact"];
const WHATSAPP = "https://wa.me/201062588052";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // النافبار يبقى زجاجي بعد ما ننزل شوية
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // نحدد القسم الظاهر حالياً عشان نلوّن اللينك بتاعه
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

  // قفل السكرول + الخروج بـ Escape وقت ما القائمة مفتوحة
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/70 backdrop-blur-lg border-b border-slate-800/80 py-3"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <nav className="section-container flex items-center justify-between gap-4">

        {/* ===== Logo ===== */}
        <a href="#home" className="group flex items-center gap-3" aria-label="Home">
          <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-purple-900 flex items-center justify-center
                           shadow-lg shadow-primary/30 group-hover:shadow-primary/50 transition-shadow duration-300">
            <span className="text-xl font-bold text-white" style={{ fontFamily: "serif" }}>HM</span>
          </span>
          <span className="hidden sm:block leading-tight">
            <span className="block text-white font-semibold tracking-wide">Hazem Mahisin</span>
            <span className="block text-[11px] text-slate-400">Front-End Developer</span>
          </span>
        </a>

        {/* ===== Desktop links ===== */}
        <ul className="hidden md:flex items-center gap-1 bg-slate-900/50 border border-slate-800 rounded-full p-1.5 backdrop-blur-sm">
          {LINKS.map(link => (
            <li key={link}>
              <a
                href={`#${link}`}
                className={`relative block px-4 lg:px-5 py-2 rounded-full text-sm capitalize transition-colors duration-300 ${
                  active === link ? "text-white" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {active === link && (
                  <motion.span
                    layoutId="activeNavLink"
                    className="absolute inset-0 bg-primary rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 500, damping: 32 }}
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
                       border-2 border-primary text-white text-sm font-medium uppercase tracking-wide
                       hover:bg-primary transition-colors duration-300"
          >
            <Send size={16} />
            Let&apos;s Talk
          </motion.a>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            className="md:hidden w-11 h-11 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center
                       text-white hover:border-primary/60 transition-colors"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* ===== Mobile menu ===== */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="md:hidden fixed top-0 right-0 bottom-0 w-[78%] max-w-xs z-50
                         bg-slate-950 border-l border-slate-800 flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800">
                <span className="text-white font-semibold">Menu</span>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center
                             text-slate-300 hover:text-white hover:border-primary/60 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <ul className="flex flex-col gap-1 p-4">
                {LINKS.map((link, i) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.06 + i * 0.06 }}
                  >
                    <a
                      href={`#${link}`}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3 rounded-xl capitalize transition-colors duration-300 ${
                        active === link
                          ? "bg-primary text-white font-medium"
                          : "text-slate-300 hover:bg-slate-900 hover:text-white"
                      }`}
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto p-4 border-t border-slate-800">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full
                             bg-primary text-white font-medium hover:bg-primary/85 transition-colors"
                >
                  <Send size={17} />
                  Let&apos;s Talk
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
