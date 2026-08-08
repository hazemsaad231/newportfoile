import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Download } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebookSquare, FaWhatsapp } from "react-icons/fa";


const STATS = [
  { value: '2+',  label: 'Years of Experience' },
  { value: '20+', label: 'Projects Completed' },
  { value: '5+',  label: 'Production Platforms' },
];

const Home = () => {
  return (
    <section
      id="home"
      className="relative flex items-center pt-48 md:pt-52 pb-20 md:pb-28 overflow-hidden"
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
          <div className="grid grid-cols-2 gap-3 sm:gap-5 w-full max-w-md mb-10">
            <motion.a
              href="/CV.pdf"
              download="HazemSaad_CV.pdf"
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center justify-center gap-2 whitespace-nowrap
                         px-3 py-3.5 sm:py-4 rounded-full
                         bg-gradient-to-r from-primary to-purple-500 text-white
                         text-xs sm:text-base font-semibold uppercase tracking-wide
                         ring-2 ring-primary/40 ring-offset-2 ring-offset-slate-950
                         shadow-[0_0_35px_-5px] shadow-primary/70
                         hover:shadow-[0_0_50px_-2px] hover:shadow-primary/90
                         transition-shadow duration-300"
            >
              <span aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-primary/40 blur-xl -z-10
                               animate-pulse" />
              <Download className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              Download CV
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap
                         px-3 py-3.5 sm:py-4 rounded-full
                         border-2 border-primary/60 bg-primary/10 backdrop-blur-sm
                         text-white text-xs sm:text-base font-semibold uppercase tracking-wide
                         shadow-[0_0_25px_-8px] shadow-primary/60
                         hover:bg-primary/20 hover:border-primary
                         hover:shadow-[0_0_40px_-6px] hover:shadow-primary/80
                         transition-all duration-300"
            >
              View Work
            </motion.a>

          </div>
        </motion.div>

        {/* ===== Stats ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-2xl">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.12 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-center items-center group relative overflow-hidden rounded-2xl px-5 py-6
                         bg-gradient-to-br from-slate-900/80 to-slate-900/30 backdrop-blur-sm
                         border border-slate-800 hover:border-primary/60
                         shadow-lg shadow-black/20 hover:shadow-[0_0_35px_-10px] hover:shadow-primary/60
                         transition-[border-color,box-shadow] duration-300"
            >
              {/* شريط علوي مضيء */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent
                           opacity-40 group-hover:opacity-100 transition-opacity duration-300"
              />
              {/* توهج داخلي عند المرور */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full
                           bg-primary/25 blur-2xl opacity-0 group-hover:opacity-100
                           transition-opacity duration-500"
              />

              <span
                className="relative block text-4xl md:text-[42px] font-bold leading-none
                           bg-gradient-to-r from-primary to-white bg-clip-text text-transparent"
                style={{ WebkitTextFillColor: "transparent" }}
              >
                {stat.value}
              </span>
              <span className="relative block text-[13px] font-medium tracking-wide text-slate-400
                               group-hover:text-slate-200 mt-2 text-center transition-colors duration-300">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
