import { motion } from "framer-motion";

const SkillCard = ({ skill, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.85 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.08 }}
    whileHover={{ y: -6 }}
    className="bg-[#1a202c]/40 border border-white/5 rounded-2xl p-6 text-center hover:border-indigo-500/30 transition-all duration-300 group"
  >
    {/* Icon */}
    <div
      className={`text-5xl mb-5 flex justify-center group-hover:scale-110 transition-transform duration-500 drop-shadow-xl ${skill.color}`}
    >
      {skill.icon}
    </div>

    {/* Name */}
    <h3 className="font-bold text-white text-base mb-5 tracking-wide">
      {skill.name}
    </h3>

    {/* Progress bar label row */}
    <div className="flex justify-between mb-2 text-[10px] font-bold uppercase tracking-widest">
      <span className="text-indigo-400/70">Level</span>
      <span className="text-gray-500 group-hover:text-indigo-400 transition-colors">
        {skill.percent}
      </span>
    </div>

    {/* Animated progress bar */}
    <div className="h-1.5 rounded-full bg-gray-800/60 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: skill.percent }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, delay: 0.4, ease: "circOut" }}
        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]"
      />
    </div>
  </motion.div>
);

export default SkillCard;
