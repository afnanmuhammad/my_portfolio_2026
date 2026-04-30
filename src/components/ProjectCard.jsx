import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";

const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="group flex flex-col bg-[#1a202c]/40 border border-white/5 rounded-3xl overflow-hidden hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500"
  >
    {/* Image */}
    <div className="relative overflow-hidden aspect-video">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {/* Hover overlay with action icons */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
        <IconLink href={project.live} label="Live Preview">
          <FiExternalLink size={18} />
        </IconLink>
        <IconLink href={project.github} label="Source Code" dark>
          <FaGithub size={18} />
        </IconLink>
      </div>
    </div>

    {/* Body */}
    <div className="flex flex-col flex-grow p-6">
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors duration-300">
        {project.title}
      </h3>

      <p className="text-sm text-gray-400 leading-relaxed mb-5 line-clamp-2 flex-grow">
        {project.desc}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag, i) => (
          <span
            key={i}
            className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-400 group-hover:border-indigo-500/30 group-hover:text-indigo-300 transition-colors duration-500"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer links */}
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-sm font-semibold text-gray-300 hover:text-indigo-400 transition-colors group/link"
        >
          Live Preview
          <FiArrowRight className="group-hover/link:translate-x-1 transition-transform" />
        </a>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="text-gray-600 hover:text-white transition-colors"
        >
          <FaGithub size={17} />
        </a>
      </div>
    </div>
  </motion.div>
);

/* Small icon button used in the hover overlay */
const IconLink = ({ href, children, dark = false }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noreferrer"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className={`p-3 rounded-full shadow-xl transition-colors
      ${dark
        ? "bg-black text-white border border-white/10 hover:bg-indigo-500"
        : "bg-white text-black hover:bg-indigo-500 hover:text-white"
      }`}
  >
    {children}
  </motion.a>
);

export default ProjectCard;
