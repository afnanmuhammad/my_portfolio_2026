import { motion } from "framer-motion";

/**
 * Button — variants: "primary" | "outline" | "ghost"
 */
const Button = ({ children, onClick, className = "", variant = "primary", type = "button", href, download }) => {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-300";

  const variants = {
    primary: "px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20",
    outline:
      "px-6 py-3 btn-gradient-border text-white hover:bg-white/5",
    ghost: "px-4 py-2 text-gray-400 hover:text-white hover:bg-white/5",
  };

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;
