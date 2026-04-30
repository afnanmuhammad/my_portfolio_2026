import {
  FaUser,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Section from "../components/Section";
import Reveal from "../components/Reveal";

const infoItems = [
  { icon: <FaUser />,          label: "Name",       value: "Muhammad Afnan" },
  { icon: <FaGraduationCap />, label: "Degree",     value: "BS Software Engineering" },
  { icon: <FaGraduationCap />, label: "University", value: "Islamia College Peshawar" },
  { icon: <FaMapMarkerAlt />,  label: "Location",   value: "Islamabad, Pakistan" },
  { icon: <FaEnvelope />,      label: "Email",      value: "muhammadafnan849@gmail.com" },
  { icon: <FaPhone />,         label: "Phone",      value: "(302) 977-0091" },
];

const About = () => (
  <Section id="about" className="bg-[#0a0f1e]/40 relative overflow-hidden">
    {/* Decorative blob */}
    <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />

    <div className="flex flex-col gap-14 relative z-10">
      {/* Header */}
      <div className="flex flex-col gap-4 max-w-3xl">
        <Reveal>
          <p className="text-indigo-400 font-bold text-xs uppercase tracking-[0.3em]">
            Who I Am
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-extrabold">
            About{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="h-1.5 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
        </Reveal>
        <Reveal delay={0.4}>
          <p className="text-gray-400 text-lg leading-relaxed">
            I'm a results-driven React developer passionate about creating fluid
            user experiences and robust web architectures. I bridge the gap
            between complex technical logic and intuitive visual design.
          </p>
        </Reveal>
      </div>

      {/* Info cards grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {infoItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="flex items-center gap-5 p-5 rounded-2xl bg-[#1a202c]/40 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 group"
          >
            <div className="text-xl text-indigo-400 bg-indigo-500/10 p-3.5 rounded-xl group-hover:bg-indigo-500 group-hover:text-white transition-all duration-400 flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-0.5">
                {item.label}
              </p>
              <p className="text-sm md:text-base font-semibold text-gray-200 group-hover:text-white transition-colors">
                {item.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </Section>
);

export default About;
