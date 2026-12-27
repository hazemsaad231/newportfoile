import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Download, ArrowRight, Sparkles, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebookSquare, FaWhatsapp } from "react-icons/fa";

const STATS = [
  { value: '2+',  label: 'Years of Experience', detail: 'Full-stack engineering' },
  { value: '20+', label: 'Projects Completed',  detail: 'Web apps & dashboards' },
  { value: '5+',  label: 'Production Platforms', detail: 'Shipped to real users' },
];

const SOCIALS = [
  { name: 'GitHub',   icon: FaGithub,         href: 'https://github.com/hazemsaad231' },
  { name: 'LinkedIn', icon: FaLinkedin,       href: 'https://www.linkedin.com/in/hazem-saad-719083282' },
  { name: 'WhatsApp', icon: FaWhatsapp,       href: 'https://wa.me/201062588052' },
  { name: 'Facebook', icon: FaFacebookSquare, href: 'https://www.facebook.com/hazem.mahisin' },
];

const STACK_HIGHLIGHTS = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'];

const Home = () => {
  return (
    <section
      id="home"
      className="relative flex items-center pt-32 sm:pt-36 md:pt-44 pb-20 md:pb-28 overflow-hidden"
    >
      {/* ===== Ambient Glow Orbs ===== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-16 -left-32 w-[26rem] h-[26rem] rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute top-1/3 right-0 w-[30rem] h-[30rem] rounded-full bg-purple-700/15 blur-[150px]" />
      </div>

      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* ===== Left Column: Intro & CTAs ===== */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-6
                            bg-white/[0.04] border border-white/[0.1] backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-300">
                Available for freelance &amp; full-time roles
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[68px] font-bold tracking-tight leading-[1.08] text-white">
              Hi, I&apos;m{' '}
              <span
                className="bg-gradient-to-r from-primary via-purple-400 to-white bg-clip-text text-transparent"
                style={{ WebkitTextFillColor: 'transparent' }}
              >
                Hazem
              </span>
            </h1>

            <h2 className="mt-3 font-mono text-lg sm:text-2xl md:text-[26px] text-primary-light min-h-[1.5em] flex items-center gap-2">
              <span className="text-slate-500 select-none">&gt;</span>
              <TypeAnimation
                sequence={[
                  'Software Engineer', 1800,
                  'Full-Stack Developer', 1800,
                  'React & Next.js Engineer', 1800,
                ]}
                wrapper="span"
                speed={45}
                repeat={Infinity}
                cursor={true}
              />
            </h2>

            <p className="mt-5 text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
              I craft fast, accessible web applications and production-grade dashboards
              with clean architecture, smooth motion, and pixel-level attention to detail.
            </p>

            {/* ===== Actions ===== */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                href="/CV.pdf"
                download="HazemSaad_CV.pdf"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center justify-center gap-2.5
                           px-7 py-3.5 rounded-full
                           bg-gradient-to-r from-primary to-purple-600 text-white
                           text-sm sm:text-base font-semibold tracking-wide
                           shadow-glow hover:shadow-glow-lg
                           border border-white/15 transition-all duration-300"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
                Download CV
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-2
                           px-7 py-3.5 rounded-full
                           bg-white/[0.04] border border-white/[0.12] backdrop-blur-md
                           text-white text-sm sm:text-base font-semibold tracking-wide
                           hover:bg-white/[0.08] hover:border-primary/60
                           transition-all duration-300"
              >
                View Work
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
            </div>

            {/* ===== Socials ===== */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-500 mr-1">
                Connect
              </span>
              <span className="h-px w-6 bg-white/10" />
              {SOCIALS.map(({ name, icon: Icon, href }) => (
                <motion.a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.08]
                             flex items-center justify-center text-slate-400
                             hover:text-white hover:border-primary/50 hover:bg-primary/15
                             transition-all duration-300"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ===== Right Column: Glass Developer Profile Card ===== */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/25 via-purple-500/10 to-transparent blur-2xl -z-10"
            />

            <div className="relative rounded-3xl overflow-hidden bg-[#0c0c16]/85 backdrop-blur-2xl border border-white/[0.1] shadow-2xl shadow-black/60">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent" />

              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] bg-white/[0.02]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Terminal size={13} className="text-primary-light" />
                  hazem.config.ts
                </span>
                <span className="w-10" />
              </div>

              <div className="p-6 font-mono text-xs sm:text-[13px] leading-7 text-slate-300 overflow-x-auto">
                <p>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-sky-300">developer</span>{' '}
                  <span className="text-slate-500">=</span>{' '}
                  <span className="text-slate-400">{'{'}</span>
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">name:</span>{' '}
                  <span className="text-emerald-300">&apos;Hazem Mahisin&apos;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">role:</span>{' '}
                  <span className="text-emerald-300">&apos;Software &amp; Full-Stack Dev&apos;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">focus:</span>{' '}
                  <span className="text-emerald-300">&apos;Dashboards &amp; Web Apps&apos;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">experience:</span>{' '}
                  <span className="text-amber-300">&apos;2+ years&apos;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">openToWork:</span>{' '}
                  <span className="text-primary-light">true</span>,
                </p>
                <p className="text-slate-400">{'};'}</p>
              </div>

              <div className="px-6 py-4 border-t border-white/[0.07] bg-white/[0.02]">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-3">
                  <Sparkles size={12} className="text-primary-light" />
                  Core Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {STACK_HIGHLIGHTS.map(tech => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium
                                 bg-primary/10 text-primary-light border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ===== Stats Glass Strip ===== */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl px-6 py-6 glass-panel-hover"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent
                           opacity-40 group-hover:opacity-100 transition-opacity duration-300"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full
                           bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100
                           transition-opacity duration-500"
              />

              <div className="relative flex items-center justify-between gap-4">
                <div>
                  <span
                    className="font-display block text-3xl sm:text-4xl font-bold leading-none
                               bg-gradient-to-r from-white via-purple-200 to-primary-light bg-clip-text text-transparent"
                    style={{ WebkitTextFillColor: 'transparent' }}
                  >
                    {stat.value}
                  </span>
                  <span className="block text-sm font-semibold text-slate-200 mt-2">
                    {stat.label}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">
                    {stat.detail}
                  </span>
                </div>
                <span className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center
                                 text-primary-light font-mono text-xs font-semibold shrink-0">
                  0{i + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
