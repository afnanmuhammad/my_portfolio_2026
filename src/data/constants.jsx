import img1 from "../assets/images/E-com.png";
import img2 from "../assets/images/real_Estate.png";
import img3 from "../assets/images/city-uni.png";
import img4 from "../assets/images/portfolio.png";
import img5 from "../assets/images/market-loop.png";
import img6 from "../assets/images/Weather_app.png";

import { FaHtml5, FaCss3Alt, FaReact, FaGithub } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { SiTailwindcss } from "react-icons/si";

export const navLinks = [
  { name: "Home",     id: "home"     },
  { name: "About",    id: "about"    },
  { name: "Projects", id: "projects" },
  { name: "Skills",   id: "skills"   },
  { name: "Contact",  id: "contact"  },
];

export const projects = [
  {
    title:  "E-Commerce Website",
    desc:   "Full e-commerce platform with modern UI and features.",
    tags:   ["React", "Tailwind"],
    live:   "https://e-commerce-website-omega-beryl.vercel.app/",
    github: "https://github.com/afnanmuhammad",
    image:  img1,
  },
  {
    title:  "Real Estate App",
    desc:   "Property listing and browsing application.",
    tags:   ["React", "API"],
    live:   "https://react-projects-real-estate.vercel.app/",
    github: "https://github.com/afnanmuhammad",
    image:  img2,
  },
  {
    title:  "City University Project",
    desc:   "Academic project built using React.",
    tags:   ["React", "UI"],
    live:   "https://react-work-01-project-for-city-university.vercel.app/",
    github: "https://github.com/afnanmuhammad",
    image:  img3,
  },
  {
    title:  "Portfolio Website",
    desc:   "Personal portfolio to showcase skills and projects.",
    tags:   ["HTML", "Bootstrap", "JavaScript"],
    live:   "https://portfolio-for-afnan.vercel.app/",
    github: "https://github.com/afnanmuhammad",
    image:  img4,
  },
  {
    title:  "Market Loop App",
    desc:   "Modern marketplace-style React application.",
    tags:   ["React", "Dashboard"],
    live:   "https://market-loop-nf9omxqha-afnanmuhammads-projects.vercel.app/",
    github: "https://github.com/afnanmuhammad",
    image:  img5,
  },
  {
    title:  "Weather App",
    desc:   "Real-time weather forecast application using an API.",
    tags:   ["React", "API"],
    live:   "https://weather-app-beta-weld.vercel.app/",
    github: "https://github.com/afnanmuhammad",
    image:  img6,
  },
];

export const skills = [
  { name: "HTML",        icon: <FaHtml5 />,          percent: "95%", color: "text-orange-500" },
  { name: "CSS",         icon: <FaCss3Alt />,         percent: "90%", color: "text-blue-500"   },
  { name: "JavaScript",  icon: <IoLogoJavascript />,  percent: "85%", color: "text-yellow-400" },
  { name: "React JS",    icon: <FaReact />,           percent: "90%", color: "text-cyan-400"   },
  { name: "Tailwind CSS",icon: <SiTailwindcss />,     percent: "90%", color: "text-sky-400"    },
  { name: "Git & GitHub",icon: <FaGithub />,          percent: "85%", color: "text-gray-200"   },
];
