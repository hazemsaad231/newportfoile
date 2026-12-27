import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { experience } from "../Data/data";
import SectionHeading from '../shared/SectionHeading';

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-container">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          subtitle="Where I've worked and what I've been building along the way."
        />

        <div className="relative w-full">
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-2 bottom-2 w-px -translate-x-1/2
                       bg-gradient-to-b from-primary via-primary/40 to-transparent"
          />

          <div className="space-y-8 md:space-y-10">
            {experience.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={`${item.title}-${item.date}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={`relative flex items-start md:items-center ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-10
                                  w-10 h-10 rounded-xl bg-[#0c0c16] border border-primary/60
                                  flex items-center justify-center shadow-glow-sm">
                    <Briefcase className="w-4 h-4 text-primary-light" />
                  </div>

                  <div
                    className={`w-full pl-14 md:pl-0 md:w-[calc(50%-2.25rem)] ${
                      isEven ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <article className="group relative rounded-2xl p-6 glass-panel-hover overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent
                                   opacity-30 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono
                                         bg-primary/10 text-primary-light border border-primary/25">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.date}
                        </span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-primary-light transition-colors">
                        {item.name}
                      </h3>

                      <h4 className="text-sm font-semibold text-primary-light/90 mt-1 mb-3">
                        {item.title}
                      </h4>

                      <p className="text-slate-400 text-sm leading-relaxed">
                        {item.text}
                      </p>
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
