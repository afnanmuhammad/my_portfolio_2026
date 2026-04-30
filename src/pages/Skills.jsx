import { skills } from "../data/constants.jsx";
import Section from "../components/Section";
import SkillCard from "../components/SkillCard";
import Reveal from "../components/Reveal";

const Skills = () => (
  <Section id="skills">
    <div className="flex flex-col gap-14">
      {/* Heading */}
      <div>
        <Reveal>
          <p className="text-indigo-400 font-bold tracking-[0.3em] text-xs uppercase mb-3">
            My Expertise
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-5">
            Technical{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            I continuously learn and adapt to new technologies to build modern,
            performant, and scalable web applications.
          </p>
        </Reveal>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {skills.map((skill, i) => (
          <SkillCard key={i} skill={skill} index={i} />
        ))}
      </div>
    </div>
  </Section>
);

export default Skills;
