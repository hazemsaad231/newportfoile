import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

/**
 * عنوان القسم الموحّد بتشطيب Modern Dark Glass.
 */
const SectionHeading = ({ eyebrow, title, subtitle, align = 'center' }) => {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className={`section-header ${isCenter ? 'text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <div className={`mb-3 inline-flex items-center gap-2 ${isCenter ? 'justify-center' : ''}`}>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest
                           bg-primary/10 text-primary-light border border-primary/25 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {eyebrow}
          </span>
        </div>
      )}

      <div className={isCenter ? 'flex flex-col items-center' : ''}>
        <h2
          className="font-display bg-gradient-to-r from-white via-slate-100 to-primary-light bg-clip-text text-transparent
                     text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight inline-flex items-baseline gap-2 pb-1"
          style={{ WebkitTextFillColor: 'transparent' }}
        >
          <span>{title}</span>
          <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-primary shadow-glow-sm shrink-0" />
        </h2>
      </div>

      {subtitle && (
        <p
          className={`mt-3 text-slate-400 text-sm sm:text-base leading-relaxed ${
            isCenter ? 'max-w-xl mx-auto' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

SectionHeading.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(['center', 'left']),
};

export default SectionHeading;
