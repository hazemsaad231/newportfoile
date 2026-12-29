import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ExternalLink, Github, Check, X,
  ChevronLeft, ChevronRight, Lock, Maximize2
} from 'lucide-react';
import { projects, getProjectBySlug } from '../Data/data';

const normalizeShot = (shot) =>
  typeof shot === 'string' || !shot?.src ? { src: shot, caption: '' } : shot;

const ProjectDetails = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [lightbox, setLightbox] = useState(null);

  const gallery = (project?.gallery || []).map(normalizeShot);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const showPrev = useCallback(
    () => setLightbox(i => (i === null ? null : (i - 1 + gallery.length) % gallery.length)),
    [gallery.length]
  );
  const showNext = useCallback(
    () => setLightbox(i => (i === null ? null : (i + 1) % gallery.length)),
    [gallery.length]
  );

  useEffect(() => {
    if (lightbox === null) return;

    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightbox, closeLightbox, showPrev, showNext]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center">
        <h1 className="font-display text-3xl font-bold text-white">Project not found</h1>
        <p className="text-slate-400">The project you&apos;re looking for doesn&apos;t exist.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-purple-600
                     text-white font-semibold shadow-glow-sm hover:opacity-95 transition-opacity"
        >
          <ArrowLeft size={18} /> Back to projects
        </Link>
      </div>
    );
  }

  const siblings = projects.filter(p => p.category === project.category);
  const currentIndex = siblings.findIndex(p => p.slug === project.slug);
  const nextProject = siblings[(currentIndex + 1) % siblings.length];

  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Year', value: project.year },
    { label: 'Client', value: project.client },
    { label: 'Status', value: project.status },
    { label: 'Type', value: project.category === 'fullstack' ? 'Full Stack' : project.category === 'wordpress' ? 'WordPress' : 'Frontend' },
  ].filter(row => row.value);

  return (
    <div className="min-h-screen pb-24">
      <div className="sticky top-0 z-30 backdrop-blur-xl bg-[#06060b]/80 border-b border-white/[0.08]">
        <div className="section-container py-4 flex items-center justify-between">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-primary-light transition-colors"
          >
            <ArrowLeft size={18} />
            <span>All projects</span>
          </Link>

          <div className="flex items-center gap-3">
            {project.gitHub && (
              <a
                href={project.gitHub}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Source code"
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.1] flex items-center justify-center
                           text-slate-300 hover:text-white hover:border-primary/60 transition-colors"
              >
                <Github size={18} />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full
                           bg-gradient-to-r from-primary to-purple-600 text-white text-sm font-semibold
                           shadow-glow-sm hover:shadow-glow transition-all duration-300"
              >
                Live Demo <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="section-container max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="pt-12 pb-8"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider
                           bg-primary/10 text-primary-light border border-primary/25">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {project.category === 'fullstack' ? 'Full Stack' : project.category === 'wordpress' ? 'WordPress' : 'Frontend'}
          </span>

          <h1 className="font-display mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white capitalize">
            {project.title}
          </h1>

          {!project.link && (
            <p className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400
                          bg-white/[0.03] border border-white/[0.08] backdrop-blur-md rounded-xl px-3.5 py-2">
              <Lock size={14} className="text-primary-light" />
              Internal product — no public demo available.
            </p>
          )}
        </motion.header>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative rounded-3xl overflow-hidden border border-white/[0.1] shadow-2xl shadow-black/70 bg-[#0c0c16]"
        >
          <img src={project.img} alt={project.title} className="w-full object-cover" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10 mt-14">
          <div className="lg:col-span-2 space-y-12">
            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-white mb-4">Overview</h2>
              <p className="text-slate-300 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                {project.overview || project.description}
              </p>
            </section>

            {project.features?.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-bold text-white mb-5">Key features</h2>
                <ul className="grid sm:grid-cols-2 gap-3.5">
                  {project.features.map((feature, i) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.04 }}
                      className="flex items-start gap-3 glass-panel-hover rounded-2xl p-4"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center flex-shrink-0">
                        <Check size={12} className="text-primary-light" />
                      </span>
                      <span className="text-slate-300 text-sm leading-relaxed">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            {meta.length > 0 && (
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-500 mb-4">
                  Project info
                </h3>
                <dl className="space-y-3.5">
                  {meta.map(row => (
                    <div key={row.label} className="flex justify-between gap-4 text-sm border-b border-white/[0.05] pb-2.5 last:border-0 last:pb-0">
                      <dt className="text-slate-500">{row.label}</dt>
                      <dd className="text-slate-100 font-medium text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {project.skills?.length > 0 && (
              <div className="glass-panel rounded-3xl p-6">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-500 mb-4">
                  Built with
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-primary/10 text-primary-light border border-primary/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {gallery.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold text-white mb-6">Gallery</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {gallery.map((shot, i) => (
                <motion.button
                  key={shot.src + i}
                  type="button"
                  onClick={() => setLightbox(i)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: (i % 2) * 0.08 }}
                  className="group relative rounded-2xl overflow-hidden glass-panel-hover text-left"
                >
                  <img
                    src={shot.src}
                    alt={shot.caption || `${project.title} screenshot ${i + 1}`}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  <span className="absolute inset-0 bg-[#06060b]/60 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-primary shadow-glow-sm flex items-center justify-center">
                      <Maximize2 size={18} className="text-white" />
                    </span>
                  </span>

                  {shot.caption && (
                    <span className="block px-4 py-3 text-sm text-slate-300 border-t border-white/[0.07]">
                      {shot.caption}
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          </section>
        )}

        {nextProject && nextProject.slug !== project.slug && (
          <div className="mt-20 pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-primary-light transition-colors"
            >
              <ArrowLeft size={18} /> All projects
            </Link>

            <Link
              to={`/project/${nextProject.slug}`}
              className="group inline-flex items-center gap-3 text-right sm:justify-end"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500">Next project</span>
              <span className="font-display text-lg font-semibold text-white group-hover:text-primary-light transition-colors capitalize">
                {nextProject.title}
              </span>
              <ChevronRight size={20} className="text-primary-light transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/[0.08] border border-white/[0.15] flex items-center justify-center text-white hover:bg-primary transition-colors"
            >
              <X size={20} />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); showPrev(); }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 w-12 h-12 rounded-full bg-white/[0.08] border border-white/[0.15] flex items-center justify-center text-white hover:bg-primary transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); showNext(); }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 w-12 h-12 rounded-full bg-white/[0.08] border border-white/[0.15] flex items-center justify-center text-white hover:bg-primary transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            <motion.figure
              key={lightbox}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full"
            >
              <img
                src={gallery[lightbox].src}
                alt={gallery[lightbox].caption || `Screenshot ${lightbox + 1}`}
                className="w-full max-h-[80vh] object-contain rounded-xl border border-white/[0.1]"
              />
              <figcaption className="mt-4 text-center text-slate-300 text-sm">
                {gallery[lightbox].caption}
                <span className="block mt-1 font-mono text-slate-500 text-xs">
                  {lightbox + 1} / {gallery.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetails;
