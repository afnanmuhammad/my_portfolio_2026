import profileImg from "../assets/images/AfnanProfileImage.jpg";
import { FaGithub } from "react-icons/fa";
import { BiLogoLinkedin } from "react-icons/bi";
import { MdEmail } from "react-icons/md";
import { motion } from "framer-motion";
import Section from "../components/Section";
import Button from "../components/Button";
import Reveal from "../components/Reveal";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/m-afnan",
    icon: <BiLogoLinkedin size={20} />,
    label: "LinkedIn",
    color: "text-blue-400 hover:bg-blue-500/20",
  },
  {
    href: "https://github.com/afnanmuhammad",
    icon: <FaGithub size={18} />,
    label: "GitHub",
    color: "text-gray-400 hover:bg-white/10",
  },
  {
    href: "mailto:muhammadafnan849@gmail.com",
    icon: <MdEmail size={20} />,
    label: "Email",
    color: "text-pink-400 hover:bg-pink-500/20",
  },
];

const Home = () => {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <Section id="home" className="pt-44 pb-28">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">
        {/* ── Left text ── */}
        <div className="flex flex-col gap-5 max-w-xl text-center lg:text-left">
          <Reveal delay={0.05}>
            <p className="bg-linear-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent  text-lg uppercase tracking-[0.3em]">
              Hello, I'M
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Muhammad{" "}
              <span className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Afnan
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.25}>
            <h2 className="text-xl md:text-3xl font-bold text-gray-300">
              React Developer &amp; UI Enthusiast
            </h2>
          </Reveal>

          <Reveal delay={0.35}>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              I build modern, responsive, and user-friendly web applications
              using React.js, Tailwind CSS, and current web technologies.
            </p>
          </Reveal>

          {/* Buttons */}
          <Reveal delay={0.45}>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Button onClick={() => scrollTo("projects")}>View My Work</Button>
              <Button variant="outline" onClick={() => scrollTo("contact")}>
                Let's Talk
              </Button>
            </div>
          </Reveal>

          {/* Social icons */}
          <Reveal delay={0.55}>
            <div className="flex gap-3 justify-center lg:justify-start mt-2">
              {socialLinks.map(({ href, icon, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -4 }}
                  className={`p-2.5 rounded-xl border border-white/10 transition-colors duration-300 ${color}`}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* ── Profile image ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex-shrink-0 group"
        >
          {/* Glow ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-3 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500"
          />
          {/* Border + image */}
          <div className="relative z-10 p-[3px] rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-2xl">
            <img
              src={profileImg}
              alt="Muhammad Afnan"
              className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-[#070a12]"
            />
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default Home;
