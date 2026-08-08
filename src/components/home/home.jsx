import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Download } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebookSquare, FaWhatsapp } from "react-icons/fa";

const SOCIALS = [
  { name: 'GitHub',   icon: FaGithub,         href: 'https://github.com/hazemsaad231' },
  { name: 'LinkedIn', icon: FaLinkedin,       href: 'https://www.linkedin.com/in/hazem-saad-719083282' },
  { name: 'Facebook', icon: FaFacebookSquare, href: 'https://www.facebook.com/hazem.mahisin' },
  { name: 'WhatsApp', icon: FaWhatsapp,       href: 'https://wa.me/201062588052' },
];

const STATS = [
  { value: '2+',  label: 'Years of Experience' },
  { value: '20+', label: 'Projects Completed' },
  { value: '5+',  label: 'Production Platforms' },
];

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-40 pb-20 md:pb-28 overflow-hidden"
    >
      {/* ===== توهج خلفي خفيف ===== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-purple-700/10 blur-[130px]" />
      </div>

      <div className="section-container">
        {/* ===== Intro ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >

          <h1
            className="bg-gradient-to-r from-primary to-white bg-clip-text text-transparent
                       text-5xl md:text-6xl xl:text-[65px] font-bold tracking-[2px] inline-block pb-1"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            I&apos;m Hazem
          </h1>

          <h2 className="text-2xl md:text-4xl xl:text-[40px] text-slate-200 my-2 min-h-[1.4em]">
            <TypeAnimation
              sequence={[
                'software engineer', 1500,
                'front end developer', 1500,
                'react developer', 1500,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
              cursor={true}
            />
          </h2>

          <p className="text-slate-400 text-base md:text-lg max-w-xl leading-relaxed mb-6">
          I build fast, accessible web apps and production-grade dashboards
          </p>

          {/* ===== Actions ===== */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <motion.a
              href="/CV.pdf"
              download="HazemSaad_CV.pdf"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full
                         bg-primary text-white text-sm font-medium uppercase tracking-wide
                         shadow-lg shadow-primary/30 hover:bg-primary/85 transition-colors duration-300"
            >
              <Download size={18} />
              Download CV
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full
                         border border-slate-700 text-slate-200 text-sm font-medium uppercase tracking-wide
                         hover:border-primary hover:text-white transition-colors duration-300"
            >
              View Work
            </motion.a>

            <div className="flex items-center gap-2 sm:ml-2">
              {SOCIALS.map(({ name, icon: Icon, href }) => (
                <motion.a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center
                             text-slate-400 hover:text-primary hover:border-primary/50 transition-colors duration-300"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ===== Stats ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl"
        >
          {STATS.map(stat => (
            <div
              key={stat.label}
              className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-5
                         hover:border-primary/50 transition-colors duration-300"
            >
              <span className="block text-4xl font-bold bg-gradient-to-r from-primary to-white bg-clip-text text-transparent"
                    style={{ WebkitTextFillColor: "transparent" }}>
                {stat.value}
              </span>
              <span className="block text-sm text-slate-400 mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
