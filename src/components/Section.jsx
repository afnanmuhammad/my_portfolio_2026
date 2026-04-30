import { motion } from "framer-motion";

/**
 * Section — consistent scroll-target wrapper for every page section.
 * Props: id (string), className (string), container (bool, default true)
 */
const Section = ({ id, children, className = "", container = true }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7 }}
    className={`w-full py-24 px-6 md:px-12 lg:px-20 ${className}`}
  >
    {container ? (
      <div className="max-w-7xl mx-auto">{children}</div>
    ) : (
      children
    )}
  </motion.section>
);

export default Section;
