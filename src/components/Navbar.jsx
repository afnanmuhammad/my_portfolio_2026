import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/constants.jsx";
import Button from "./Button";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -40% 0px",
      },
    );

    navLinks.forEach((link) => {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#070a12]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-5 px-6 md:px-12 lg:px-20">
        {/* LOGO */}
        <button
          onClick={() => scrollTo("home")}
          className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent"
        >
          Afnan.
        </button>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`text-sm font-medium transition-colors duration-300 ${
                activeSection === link.id
                  ? "text-indigo-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {link.name}
            </button>
          ))}
          <Button
            variant="outline"
            className="px-4 py-2 text-sm"
            href="/CV.pdf"
            download="Muhammad_Afnan_CV.pdf"
          >
            Download CV
          </Button>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden text-xl text-gray-400 hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#070d1b] border-t border-gray-800 flex flex-col items-center gap-6 py-8 shadow-2xl"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-base transition-colors ${
                  activeSection === link.id
                    ? "text-indigo-400 font-bold"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.name}
              </button>
            ))}
            <Button
              variant="outline"
              className="px-6 py-2"
              href="/public/Muhammad_Afn@n_cv.pdf"
              download="Muhammad_Afnan_CV.pdf"
            >
              Download CV
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
