import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaAws, FaGitlab, FaGitAlt, FaLinux, FaPython, FaJava,
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaDatabase,
} from "react-icons/fa";
import { profile } from "../data/portfolio.js";
import Pipeline from "./Pipeline.jsx";
import Terminal from "./Terminal.jsx";

const tools = [
  { name: "AWS", Icon: FaAws, color: "#FF9900" },
  { name: "GitLab", Icon: FaGitlab, color: "#FC6D26" },
  { name: "Git", Icon: FaGitAlt, color: "#F05032" },
  { name: "Linux", Icon: FaLinux, color: "#FCC624" },
  { name: "Python", Icon: FaPython, color: "#4B8BBE" },
  { name: "Java", Icon: FaJava, color: "#E76F00" },
  { name: "SQL", Icon: FaDatabase, color: "#5B9DFF" },
  { name: "React", Icon: FaReact, color: "#61DAFB" },
  { name: "JavaScript", Icon: FaJs, color: "#F7DF1E" },
  { name: "HTML", Icon: FaHtml5, color: "#E34F26" },
  { name: "CSS", Icon: FaCss3Alt, color: "#3B8FD9" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="section grid min-h-screen items-center gap-14 pt-32 md:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-lg text-mist"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Hi, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="name-gradient mt-2 pb-2 text-6xl font-bold leading-tight sm:text-8xl"
          >
            {profile.name}
          </motion.h1>

          <h2 className="mt-3 text-2xl font-semibold text-volt sm:text-4xl">
            <TypeAnimation sequence={profile.roles} repeat={Infinity} speed={50} />
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 max-w-lg text-lg text-mist"
          >
            {profile.tagline}
          </motion.p>

          <ul className="mt-10 flex max-w-xl flex-wrap gap-3">
            {tools.map(({ name, Icon, color }, i) => (
              <motion.li
                key={name}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.07, type: "spring", stiffness: 260, damping: 18 }}
                whileHover={{ scale: 1.2, y: -4 }}
              >
                <div
                  className="tool-float flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-panel transition-colors hover:border-white/30"
                  style={{ animationDelay: `${i * 0.25}s`, color }}
                  title={name}
                  aria-label={name}
                >
                  <Icon size={26} />
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex justify-center md:justify-end"
        >
          <div className="flex w-full max-w-sm flex-col gap-4">
            <Pipeline />
            <Terminal />
          </div>
        </motion.div>
      </div>
    </section>
  );
}