import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { projects, hasDetails } from '../Data/data';
import SectionHeading from '../shared/SectionHeading';

const Projects = () => {
  const [active, setActive] = useState('frontend');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(3);

  // التابات بتتبني من الـ category الموجودة في الداتا
  const tabs = [
    { id: 'frontend', label: 'Frontend' },
    { id: 'fullstack', label: 'Full Stack' }
  ].map(tab => ({ ...tab, data: projects.filter(p => p.category === tab.id) }));

  const currentProjects = (tabs.find(t => t.id === active) || tabs[0]).data;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setSlidesPerView(1);
      else if (window.innerWidth < 1024) setSlidesPerView(2);
      else setSlidesPerView(3);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxSlide = Math.max(0, currentProjects.length - slidesPerView);

  // لو الشاشة كبرت والـ slide الحالي بقى برّه الحدود
  useEffect(() => {
    setCurrentSlide(prev => Math.min(prev, maxSlide));
  }, [maxSlide]);

  useEffect(() => {
    setCurrentSlide(0);
  }, [active]);

  const nextSlide = () => setCurrentSlide(prev => Math.min(prev + 1, maxSlide));
  const prevSlide = () => setCurrentSlide(prev => Math.max(prev - 1, 0));

  const hasCarousel = currentProjects.length > slidesPerView;

  return (
    <section className="section" id="projects">
      <div className="section-container">
      {/* ===== Section header ===== */}
      <SectionHeading
        title="Projects"
        subtitle="A selection of things I've designed, built and shipped."
      />

      {/* ===== Tabs ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="flex justify-center mb-8 md:mb-10"
      >
        <div className="flex flex-wrap justify-center gap-1 bg-slate-900/60 p-1.5 rounded-full backdrop-blur-md border border-slate-800 shadow-lg shadow-black/40">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`relative px-5 sm:px-7 py-2.5 rounded-full text-sm sm:text-base transition-colors duration-300 ${
                active === tab.id ? 'text-white' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {active === tab.id && (
                <motion.div
                  layoutId="activeProjectTab"
                  className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/30"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <span className="font-medium relative z-10 flex items-center gap-2">
                {tab.label}
                <span
                  className={`text-[10px] leading-none px-1.5 py-1 rounded-full transition-colors ${
                    active === tab.id ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {tab.data.length}
                </span>
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* ===== Carousel ===== */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="relative"
          >
            <div className="overflow-hidden -mx-3 py-2">
              <motion.div
                className="flex items-stretch"
                animate={{ x: `-${currentSlide * (100 / slidesPerView)}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 32 }}
                drag={hasCarousel ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -60) nextSlide();
                  else if (info.offset.x > 60) prevSlide();
                }}
              >
                {currentProjects.map((item, index) => {
                  const showDetails = hasDetails(item);

                  return (
                  <div
                    key={item.id}
                    className="flex-shrink-0 px-3"
                    style={{ width: `${100 / slidesPerView}%` }}
                  >
                    <motion.article
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: index * 0.07 }}
                      className="group h-full flex flex-col rounded-2xl overflow-hidden
                                 bg-slate-900/70 backdrop-blur-sm border border-slate-800
                                 shadow-lg shadow-black/40 transition-all duration-300
                                 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/20
                                 hover:-translate-y-1.5"
                    >
                      {/* --- Cover --- */}
                      <div className="relative overflow-hidden aspect-[16/10] bg-slate-800">
                        <img
                          src={item.img}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                        />

                        {/* تدرّج بيوصّل الصورة بجسم الكارت */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />

                        {/* overlay بيظهر عند الـ hover */}
                        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {item.link && (
                            <motion.a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.12 }}
                              whileTap={{ scale: 0.95 }}
                              aria-label={`Open ${item.title} live demo`}
                              className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/40"
                            >
                              <ExternalLink size={20} />
                            </motion.a>
                          )}
                          {item.gitHub && (
                            <motion.a
                              href={item.gitHub}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.12 }}
                              whileTap={{ scale: 0.95 }}
                              aria-label={`Open ${item.title} source code`}
                              className="w-12 h-12 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
                            >
                              <Github size={20} />
                            </motion.a>
                          )}
                          {showDetails && (
                            <motion.div whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.95 }}>
                              <Link
                                to={`/project/${item.slug}`}
                                aria-label={`View ${item.title} details`}
                                className="w-12 h-12 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
                              >
                                <Info size={20} />
                              </Link>
                            </motion.div>
                          )}
                        </div>
                      </div>

                      {/* --- Body --- */}
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="text-lg font-bold text-white capitalize mb-2 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>

                        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-4">
                          {item.description}
                        </p>

                        {Array.isArray(item.skills) && item.skills.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-5">
                            {item.skills.slice(0, 5).map(skill => (
                              <span
                                key={skill}
                                className="px-2.5 py-1 rounded-md text-[11px] font-medium
                                           bg-primary/10 text-primary border border-primary/20"
                              >
                                {skill}
                              </span>
                            ))}
                            {item.skills.length > 5 && (
                              <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 text-slate-400">
                                +{item.skills.length - 5}
                              </span>
                            )}
                          </div>
                        )}

                        {/* --- Footer --- */}
                        <div className="mt-auto pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                          {showDetails ? (
                            <Link
                              to={`/project/${item.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-primary transition-colors"
                            >
                              View Details
                              <ArrowRight
                                size={16}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                              />
                            </Link>
                          ) : item.link ? (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-primary transition-colors"
                            >
                              Live Demo
                              <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </a>
                          ) : (
                            <span className="text-sm text-slate-600">Private project</span>
                          )}

                          {item.gitHub ? (
                            <a
                              href={item.gitHub}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${item.title} source code`}
                              className="text-slate-500 hover:text-white transition-colors"
                            >
                              <Github size={20} />
                            </a>
                          ) : (
                            <span className="text-[11px] text-slate-600 uppercase tracking-wide">
                              Private repo
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  </div>
                  );
                })}
              </motion.div>
            </div>

            {/* ===== Arrows ===== */}
            {hasCarousel && (
              <>
                <button
                  onClick={prevSlide}
                  disabled={currentSlide === 0}
                  aria-label="Previous projects"
                  className={`hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 z-10
                              w-12 h-12 rounded-full bg-slate-900/90 backdrop-blur-md border border-slate-700
                              items-center justify-center transition-all duration-300 ${
                                currentSlide === 0
                                  ? 'opacity-30 cursor-not-allowed'
                                  : 'hover:bg-primary hover:border-primary hover:scale-110 shadow-lg shadow-black/50'
                              }`}
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>

                <button
                  onClick={nextSlide}
                  disabled={currentSlide === maxSlide}
                  aria-label="Next projects"
                  className={`hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6 z-10
                              w-12 h-12 rounded-full bg-slate-900/90 backdrop-blur-md border border-slate-700
                              items-center justify-center transition-all duration-300 ${
                                currentSlide === maxSlide
                                  ? 'opacity-30 cursor-not-allowed'
                                  : 'hover:bg-primary hover:border-primary hover:scale-110 shadow-lg shadow-black/50'
                              }`}
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </>
            )}

            {/* ===== Dots ===== */}
            {hasCarousel && (
              <div className="flex justify-center items-center gap-2 mt-10">
                {Array.from({ length: maxSlide + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentSlide
                        ? 'bg-primary w-8 shadow-md shadow-primary/50'
                        : 'bg-slate-700 w-2 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      </div>
    </section>
  );
};

export default Projects;
