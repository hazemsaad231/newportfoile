import { useState, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ExternalLink, Github, ArrowUpRight, ArrowRight, Layers,
  Sparkles, Lock, Images, ChevronDown, ChevronUp
} from 'lucide-react';
import { projects, hasDetails } from '../Data/data';
import SectionHeading from '../shared/SectionHeading';

const CATEGORY = {
  fullstack: {
    label: 'Full Stack',
    dot: 'bg-primary-light',
    badge: 'bg-primary/20 text-purple-200 border-primary/45',
  },
  frontend: {
    label: 'Frontend',
    dot: 'bg-sky-400',
    badge: 'bg-sky-500/20 text-sky-200 border-sky-400/45',
  },
};

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'case-study', label: 'Case Studies' },
];

const INITIAL_GRID_COUNT = 6;

const ProjectCard = ({ item, index }) => {
  const showDetails = hasDetails(item);
  const category = CATEGORY[item.category] ?? CATEGORY.frontend;
  const galleryCount = item.gallery?.length || 0;

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      onMouseMove={handleMouseMove}
      className="group relative h-full flex flex-col rounded-3xl overflow-hidden
                 bg-[#0b0b14]/80 backdrop-blur-xl border border-white/[0.08]
                 shadow-[0_12px_40px_rgba(0,0,0,0.5)]
                 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50
                 hover:shadow-[0_16px_48px_-12px_rgba(135,80,247,0.35)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), rgba(135, 80, 247, 0.16), transparent 60%)',
        }}
      />

      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent
                   opacity-30 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative overflow-hidden aspect-[16/10] bg-[#08080f] m-2.5 mb-0 rounded-2xl border border-white/[0.06]">
        <img
          src={item.img}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#08080f] via-[#08080f]/15 to-transparent opacity-80" />

        <div className="absolute top-3 inset-x-3 z-10 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold
                        uppercase tracking-wide border backdrop-blur-md ${category.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${category.dot}`} />
            {category.label}
          </span>

          <div className="flex items-center gap-1.5">
            {showDetails && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold
                               uppercase tracking-wider bg-black/65 text-amber-200 border border-amber-400/35 backdrop-blur-md">
                <Sparkles size={11} />
                Case Study
              </span>
            )}
            {item.year && (
              <span className="px-2 py-1 rounded-full text-[10px] font-mono bg-black/65 text-slate-300 border border-white/15 backdrop-blur-md">
                {item.year}
              </span>
            )}
          </div>
        </div>

        {galleryCount > 0 && (
          <span className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg
                           text-[11px] font-mono bg-black/70 text-slate-200 border border-white/10 backdrop-blur-md">
            <Images size={12} className="text-primary-light" />
            {galleryCount} screens
          </span>
        )}
      </div>

      <div className="relative z-10 p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg sm:text-xl font-bold text-white capitalize leading-snug group-hover:text-primary-light transition-colors">
            {showDetails ? (
              <Link to={`/project/${item.slug}`} className="focus:outline-none">
                {item.title}
              </Link>
            ) : (
              item.title
            )}
          </h3>

          {item.link && (
            <span
              title="Live online"
              className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium
                         bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          )}
        </div>

        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-5">
          {item.description}
        </p>

        {Array.isArray(item.skills) && item.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-6">
            {item.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium
                           bg-white/[0.04] text-slate-300 border border-white/[0.08]
                           group-hover:border-primary/30 group-hover:text-purple-100 transition-colors"
              >
                {skill}
              </span>
            ))}
            {item.skills.length > 4 && (
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-primary/10 text-primary-light border border-primary/20">
                +{item.skills.length - 4}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
          {showDetails ? (
            <Link
              to={`/project/${item.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold
                         bg-primary/15 text-purple-100 border border-primary/35
                         hover:bg-primary hover:text-white hover:border-primary
                         transition-all duration-300"
            >
              Explore Case Study
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          ) : item.link ? (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold
                         bg-white/[0.05] text-white border border-white/[0.12]
                         hover:bg-primary hover:border-primary transition-all duration-300"
            >
              Live Demo
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Lock size={13} /> Internal product
            </span>
          )}

          <div className="flex items-center gap-2">
            {showDetails && item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.title} live demo`}
                title="Live Demo"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.09]
                           flex items-center justify-center text-slate-300
                           hover:text-white hover:border-primary/60 hover:bg-primary/15 transition-all"
              >
                <ExternalLink size={16} />
              </a>
            )}
            {item.gitHub ? (
              <a
                href={item.gitHub}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.title} GitHub repository`}
                title="Source Code"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.09]
                           flex items-center justify-center text-slate-300
                           hover:text-white hover:border-primary/60 hover:bg-primary/15 transition-all"
              >
                <Github size={17} />
              </a>
            ) : (
              <span
                title="Private repository"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[10px] font-mono uppercase
                           bg-white/[0.02] border border-white/[0.06] text-slate-500"
              >
                <Lock size={11} /> Private
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

ProjectCard.propTypes = {
  item: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
};

const FeaturedProjectBanner = ({ item }) => {
  const category = CATEGORY[item.category] ?? CATEGORY.fullstack;
  const galleryCount = item.gallery?.length || 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="group relative rounded-3xl overflow-hidden mb-8
                 bg-gradient-to-br from-[#10101d]/90 via-[#0b0b14]/90 to-[#090910]/90
                 backdrop-blur-2xl border border-white/[0.1]
                 shadow-[0_18px_60px_rgba(0,0,0,0.6)]
                 hover:border-primary/50 transition-all duration-500"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-70"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/20 blur-[100px]
                   opacity-60 group-hover:opacity-100 transition-opacity duration-500"
      />

      <div className="grid lg:grid-cols-12 gap-0 items-stretch">
        <div className="lg:col-span-6 relative overflow-hidden min-h-[240px] sm:min-h-[300px] lg:min-h-[360px] bg-[#08080f]">
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0b0b14] via-transparent to-transparent opacity-90 lg:opacity-70" />

          <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
                             bg-gradient-to-r from-primary to-purple-600 text-white shadow-glow-sm">
              <Sparkles size={12} />
              Featured Case Study
            </span>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md ${category.badge}`}>
              {category.label}
            </span>
          </div>

          {galleryCount > 0 && (
            <span className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl
                             text-xs font-mono bg-black/70 text-slate-200 border border-white/15 backdrop-blur-md">
              <Images size={13} className="text-primary-light" />
              {galleryCount} gallery screens
            </span>
          )}
        </div>

        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mb-3">
            {item.client && <span className="text-primary-light">{item.client}</span>}
            {item.client && item.year && <span className="text-slate-600">•</span>}
            {item.year && <span>{item.year}</span>}
            {item.role && (
              <>
                <span className="text-slate-600">•</span>
                <span>{item.role}</span>
              </>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-white capitalize leading-tight group-hover:text-primary-light transition-colors">
            <Link to={`/project/${item.slug}`}>{item.title}</Link>
          </h3>

          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            {item.description}
          </p>

          {item.skills?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {item.skills.slice(0, 6).map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-lg text-xs font-medium
                             bg-primary/10 text-purple-200 border border-primary/25"
                >
                  {skill}
                </span>
              ))}
              {item.skills.length > 6 && (
                <span className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.05] text-slate-400 border border-white/[0.08]">
                  +{item.skills.length - 6}
                </span>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={`/project/${item.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                         bg-gradient-to-r from-primary to-purple-600 text-white text-sm font-semibold
                         border border-white/15 shadow-glow-sm hover:shadow-glow transition-all duration-300"
            >
              Read Full Case Study
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>

            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full
                           bg-white/[0.05] border border-white/[0.12] text-white text-sm font-semibold
                           hover:bg-white/[0.1] hover:border-primary/50 transition-all duration-300"
              >
                Live Site
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

FeaturedProjectBanner.propTypes = {
  item: PropTypes.object.isRequired,
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    if (activeFilter === 'case-study') return projects.filter(hasDetails);
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const featuredProject = useMemo(() => {
    if (activeFilter !== 'all') return null;
    return (
      projects.find((p) => p.category === 'fullstack' && hasDetails(p)) ||
      projects.find(hasDetails) ||
      null
    );
  }, [activeFilter]);

  const gridProjects = useMemo(() => {
    const list = featuredProject
      ? filteredProjects.filter((p) => p.id !== featuredProject.id)
      : filteredProjects;
    return showAll ? list : list.slice(0, INITIAL_GRID_COUNT);
  }, [filteredProjects, featuredProject, showAll]);

  const totalGridCount = featuredProject
    ? filteredProjects.length - 1
    : filteredProjects.length;
  const hasMore = totalGridCount > INITIAL_GRID_COUNT;

  const getCount = (id) => {
    if (id === 'all') return projects.length;
    if (id === 'case-study') return projects.filter(hasDetails).length;
    return projects.filter((p) => p.category === id).length;
  };

  const handleFilterChange = (id) => {
    setActiveFilter(id);
    setShowAll(false);
  };

  return (
    <section className="section" id="projects">
      <div className="section-container">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured Projects"
          subtitle="A curated showcase of full-stack platforms, role-based dashboards, and modern web applications."
        />

        <div className="flex justify-center mb-10 md:mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full
                          bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => handleFilterChange(filter.id)}
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-300 flex items-center gap-2 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectsFilterPill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-purple-600 shadow-glow-sm -z-10"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    />
                  )}
                  <span>{filter.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white/[0.06] text-slate-400'
                    }`}
                  >
                    {getCount(filter.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {featuredProject && <FeaturedProjectBanner item={featuredProject} />}

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {gridProjects.map((item, index) => (
              <ProjectCard key={item.id} item={item} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="glass-panel rounded-3xl p-12 text-center">
            <Layers className="w-10 h-10 text-primary-light mx-auto mb-3 opacity-70" />
            <p className="text-slate-400 text-sm">No projects in this category yet.</p>
          </div>
        )}

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full
                         bg-white/[0.04] border border-white/[0.12] backdrop-blur-xl
                         text-sm font-semibold text-white
                         hover:border-primary/60 hover:bg-primary/15 hover:shadow-glow-sm
                         transition-all duration-300"
            >
              {showAll ? (
                <>
                  Show Less
                  <ChevronUp size={17} />
                </>
              ) : (
                <>
                  Show All Projects ({totalGridCount})
                  <ChevronDown size={17} />
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
