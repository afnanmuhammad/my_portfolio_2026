import { useState } from "react";
import { MdEmail, MdCheckCircle, MdError } from "react-icons/md";
import { FaUser, FaPaperPlane, FaLinkedin, FaGithub } from "react-icons/fa";
import { BsChatDotsFill } from "react-icons/bs";
import { motion } from "framer-motion";
import Section from "../components/Section";
import Button from "../components/Button";
import Reveal from "../components/Reveal";

/* ─── static contact info ─────────────────────────────────────── */
const contactInfo = [
  {
    icon: <MdEmail className="text-pink-400" />,
    title: "Email",
    value: "muhammadafnan849@gmail.com",
    link: "mailto:muhammadafnan849@gmail.com",
  },
  {
    icon: <FaLinkedin className="text-blue-400" />,
    title: "LinkedIn",
    value: "Muhammad Afnan",
    link: "https://www.linkedin.com/in/m-afnan",
  },
  {
    icon: <FaGithub className="text-gray-300" />,
    title: "GitHub",
    value: "afnanmuhammad",
    link: "https://github.com/afnanmuhammad",
  },
];

/* ─── page component ──────────────────────────────────────────── */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // 'idle' | 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate sending an email (dummy success)
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <Section id="contact" className="pb-36">
      <div className="max-w-6xl mx-auto flex flex-col gap-16">
        {/* Heading */}
        <div className="text-center flex flex-col items-center gap-4">
          <Reveal>
            <p className="text-indigo-400 font-bold tracking-[0.3em] text-xs uppercase">
              Get In Touch
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <h2 className="text-4xl md:text-6xl font-extrabold">
              Let's{" "}
              <span className="bg-linear-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
                Work Together
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.3} width="100%">
            <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
              Have a project in mind or just want to say hi? My inbox is always
              open.
            </p>
          </Reveal>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-5 gap-10 items-stretch">
          {/* Contact Cards — 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {contactInfo.map((item, i) => (
              <Reveal key={i} delay={0.2 + i * 0.1} width="100%">
                <ContactCard {...item} />
              </Reveal>
            ))}
          </div>

          {/* Form — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3 relative bg-[#1a202c]/30 border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden"
          >
            {/* subtle glow */}
            <div className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 bg-indigo-500/10 rounded-full blur-3xl" />

            <form
              onSubmit={handleSubmit}
              className="relative z-10 grid md:grid-cols-2 gap-6"
            >
              <Field
                icon={<FaUser />}
                label="Full Name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Afnan "
                required
              />
              <Field
                icon={<MdEmail />}
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="afnan@example.com"
                required
              />

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">
                  Message
                </label>
                <div className="relative group">
                  <BsChatDotsFill className="absolute top-4 left-4 text-gray-600 group-focus-within:text-indigo-400 transition-colors" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell me about your project..."
                    required
                    className="w-full bg-[#070a12]/60 border border-white/20 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-indigo-500 placeholder:text-gray-400 text-white resize-none transition-colors"
                  />
                </div>
              </div>

              <div className="md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                {/* Status Messages */}
                <div className="flex-1 w-full">
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2 text-green-400 text-sm font-semibold bg-green-400/10 py-3 px-4 rounded-xl border border-green-400/20"
                    >
                      <MdCheckCircle size={20} /> Message sent successfully!
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2 text-red-400 text-sm font-semibold bg-red-400/30 py-3 px-4 rounded-xl border border-red-400/20"
                    >
                      <MdError size={20} /> Failed to send message. Try again
                      later.
                    </motion.div>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full sm:w-auto px-10 py-4 shadow-xl shadow-indigo-500/20"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending..." : "Send Message"}{" "}
                  <FaPaperPlane className="ml-2 text-xs" />
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

/* ─── sub-components ──────────────────────────────────────────── */
const ContactCard = ({ icon, title, value, link }) => (
  <motion.a
    href={link}
    target="_blank"
    rel="noreferrer"
    whileHover={{ x: 6 }}
    className="flex items-center gap-5 p-6 rounded-2xl bg-[#1a202c]/40 border border-white/5 hover:border-indigo-500/30 transition-colors group"
  >
    <div className="text-2xl bg-white/5 p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <div>
      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">
        {title}
      </p>
      <p className="text-sm md:text-base font-bold text-gray-200 group-hover:text-white transition-colors">
        {value}
      </p>
    </div>
  </motion.a>
);

const Field = ({
  icon,
  label,
  type,
  name,
  value,
  onChange,
  placeholder,
  required,
}) => (
  <div>
    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">
      {label}
    </label>
    <div className="relative group">
      <span className="absolute top-4 left-4 text-gray-600 group-focus-within:text-indigo-400 transition-colors">
        {icon}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full bg-[#070a12]/60 border border-white/20 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-indigo-500 placeholder:text-gray-400 text-white transition-colors"
      />
    </div>
  </div>
);

export default Contact;
