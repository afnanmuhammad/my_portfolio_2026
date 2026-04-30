import { FiArrowRight } from "react-icons/fi";
import { projects } from "../data/constants.jsx";
import Section from "../components/Section";
import Button from "../components/Button";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";

const Projects = () => (
  <Section id="projects" className="bg-[#0a0f1e]/40">
    {/* Header */}
    <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-16">
      <div className="max-w-2xl">
        <Reveal>
          <p className="text-indigo-400 font-bold tracking-[0.3em] text-xs uppercase mb-3">
            My Portfolio
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
            Featured{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="text-gray-400 text-lg leading-relaxed">
            A collection of selected works showcasing my passion for building
            high-quality, performant, and user-centric web experiences.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.4}>
        <a
          href="https://github.com/afnanmuhammad"
          target="_blank"
          rel="noreferrer"
        >
          <Button variant="outline" className="hidden lg:flex whitespace-nowrap">
            All Projects <FiArrowRight />
          </Button>
        </a>
      </Reveal>
    </div>

    {/* Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, i) => (
        <ProjectCard key={i} project={project} index={i} />
      ))}
    </div>

    {/* Mobile CTA */}
    <div className="mt-12 flex justify-center lg:hidden">
      <a
        href="https://github.com/afnanmuhammad"
        target="_blank"
        rel="noreferrer"
        className="w-full sm:w-auto"
      >
        <Button variant="outline" className="w-full sm:w-auto">
          View All Projects <FiArrowRight />
        </Button>
      </a>
    </div>
  </Section>
);

export default Projects;
