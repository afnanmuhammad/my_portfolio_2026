import { motion } from "framer-motion";

/**
 * Reveal — wraps any content with a scroll-triggered fade + slide-up animation.
 * Props:
 *   delay  — stagger offset in seconds (default 0.1)
 *   width  — CSS width of the wrapper (default "fit-content")
 */
const Reveal = ({ children, delay = 0.1, width = "fit-content" }) => (
  <motion.div
    style={{ width }}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default Reveal;
