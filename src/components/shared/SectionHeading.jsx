import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

/**
 * عنوان القسم الموحّد — نفس الحجم والتدرّج والنقطة في كل الأقسام.
 * الـ h1 محجوز للـ hero بس، فالأقسام بتستخدم h2.
 */
const SectionHeading = ({ title, subtitle, align = 'center' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`section-header ${align === 'center' ? 'text-center' : 'text-left'}`}
  >
    <h2
      className="bg-gradient-to-r from-primary to-white bg-clip-text text-transparent
                 text-4xl md:text-5xl font-bold inline-block pb-2"
      style={{ WebkitTextFillColor: 'transparent' }}
    >
      {title} <span className="w-4 h-4 bg-primary inline-block rounded-full" />
    </h2>

    {subtitle && (
      <p
        className={`text-slate-400 text-sm md:text-base leading-relaxed ${
          align === 'center' ? 'max-w-xl mx-auto' : 'max-w-2xl'
        }`}
      >
        {subtitle}
      </p>
    )}
  </motion.div>
);

SectionHeading.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(['center', 'left']),
};

export default SectionHeading;
