import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap, Calendar, MapPin, Code2, Layers, Zap, ShieldCheck
} from 'lucide-react';
import { skills, Icons } from '../Data/data';
import SectionHeading from '../shared/SectionHeading';

const education = [
  {
    degree: "Bachelor's in Computer Science",
    institution: "University of Banha",
    year: "2021 – 2025",
    description: "Focused on software engineering, algorithms, data structures, and database systems."
  }
];

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Scalable Architecture',
    desc: 'Modular React & Next.js codebases built for long-term growth.',
  },
  {
    icon: Zap,
    title: 'Performance & UX',
    desc: 'Fast load times, responsive layouts, and fluid micro-interactions.',
  },
  {
    icon: ShieldCheck,
    title: 'Production Systems',
    desc: 'Dashboards, role-based panels, and full-stack integrations.',
  },
];

const ICON_MAP = Icons.reduce((acc, item) => {
  acc[item.name.toLowerCase()] = item.icon;
  return acc;
}, {});

const getSkillIcon = (skill) => {
  const key = skill.toLowerCase();
  if (ICON_MAP[key]) return ICON_MAP[key];
  if (key === 'react query') return ICON_MAP['reactquery'];
  if (key === 'mui') return ICON_MAP['meterial ui'];
  return Code2;
};

export default function About() {
  const [activeTab, setActiveTab] = useState('skills');

  const tabs = [
    { id: 'skills', label: 'Skills & Stack' },
    { id: 'education', label: 'Education' },
  ];

  return (
    <section className="section" id="about">
      <div className="section-container">
        <SectionHeading
          eyebrow="About"
          title="About Me"
          subtitle="A closer look at my background, engineering mindset, and the technologies I ship with."
          align="left"
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              <p>
                I&apos;m <span className="text-white font-semibold">Hazem</span>, a software engineer &amp; full-stack developer
                specialized in <span className="text-primary-light font-medium">React, Next.js &amp; Node.js</span>,
                with hands-on experience building secure, scalable, and high-performance web applications.
              </p>
              <p>
                I&apos;ve built e-commerce stores, enterprise control panels, and financial &amp; data management
                systems — always focused on clean interfaces, performance, and seamless user experience.
              </p>
              <p>
                I stay close to the evolving web ecosystem so every product I ship feels modern,
                maintainable, and ready for real users.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="glass-panel-hover rounded-2xl p-4 flex items-start gap-4"
                >
                  <span className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary-light" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white">{title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8"
          >
            <div className="inline-flex p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] mb-8">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="aboutTabIndicator"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-purple-600 shadow-glow-sm -z-10"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'skills' && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                >
                  {skills.map((skill, index) => {
                    const Icon = getSkillIcon(skill);
                    return (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25, delay: index * 0.025 }}
                        whileHover={{ y: -2 }}
                        className="group flex items-center gap-3 px-4 py-3 rounded-xl
                                   bg-white/[0.03] border border-white/[0.07]
                                   hover:border-primary/50 hover:bg-primary/10
                                   transition-all duration-300 cursor-default"
                      >
                        <span className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0
                                         text-primary-light group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <Icon size={16} />
                        </span>
                        <span className="text-sm font-medium text-slate-200 group-hover:text-white truncate">
                          {skill}
                        </span>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === 'education' && (
                <motion.div
                  key="education"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  {education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-2xl p-6 bg-white/[0.03] border border-white/[0.08]
                                 hover:border-primary/40 transition-colors duration-300"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                          <GraduationCap className="w-6 h-6 text-primary-light" />
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-display font-bold text-lg text-white">
                              {edu.degree}
                            </h3>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono
                                             bg-primary/10 text-primary-light border border-primary/25">
                              <Calendar className="w-3.5 h-3.5" />
                              {edu.year}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-slate-400 mt-2">
                            <MapPin className="w-4 h-4 text-primary-light" />
                            <span className="text-sm font-medium">{edu.institution}</span>
                          </div>

                          <p className="mt-4 text-slate-400 text-sm leading-relaxed">
                            {edu.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
