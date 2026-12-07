import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaPython, FaJava, FaJs, FaHtml5, FaCss3Alt, FaReact, FaDatabase,
  FaServer, FaAws, FaGitlab, FaGitAlt, FaLinux, FaTerminal,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

// level = how comfortable you are (0-100). Be honest, change these to match you.
const skills = [
  { name: "Python", group: "Languages", Icon: FaPython, color: "#4B8BBE", level: 80 },
  { name: "Core Java", group: "Languages", Icon: FaJava, color: "#E76F00", level: 80 },
  { name: "JavaScript", group: "Languages", Icon: FaJs, color: "#F7DF1E", level: 75 },
  { name: "HTML", group: "Frontend", Icon: FaHtml5, color: "#E34F26", level: 90 },
  { name: "CSS", group: "Frontend", Icon: FaCss3Alt, color: "#3B8FD9", level: 85 },
  { name: "React JS", group: "Frontend", Icon: FaReact, color: "#61DAFB", level: 75 },
  { name: "Tailwind CSS", group: "Frontend", Icon: SiTailwindcss, color: "#38BDF8", level: 70 },
  { name: "Advanced Java (JDBC)", group: "Backend", Icon: FaJava, color: "#E76F00", level: 75 },
  { name: "SQL", group: "Backend", Icon: FaDatabase, color: "#5B9DFF", level: 85 },
  { name: "DBMS", group: "Backend", Icon: FaServer, color: "#A78BFA", level: 80 },
  { name: "AWS", group: "Cloud & DevOps", Icon: FaAws, color: "#FF9900", level: 65 },
  { name: "GitLab CI/CD", group: "Cloud & DevOps", Icon: FaGitlab, color: "#FC6D26", level: 70 },
  { name: "Git", group: "Cloud & DevOps", Icon: FaGitAlt, color: "#F05032", level: 80 },
  { name: "Linux / OS commands", group: "Systems", Icon: FaLinux, color: "#FCC624", level: 75 },
  { name: "Shell basics", group: "Systems", Icon: FaTerminal, color: "#34D399", level: 65 },
];

const groups = ["All", ...new Set(skills.map((s) => s.group))];

const label = (n) => (n >= 80 ? "Strong" : n >= 70 ? "Comfortable" : "Growing");

export default function Skills() {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? skills : skills.filter((s) => s.group === active);

  return (
    <section id="skills" className="section">
      <h2 className="text-3xl font-bold">Skills</h2>
      <p className="mt-3 max-w-lg text-mist">Tools I use to build, ship and run applications.</p>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist">
        {groups.map((g) => (
          <button
            key={g}
            role="tab"
            aria-selected={active === g}
            onClick={() => setActive(g)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              active === g
                ? "border-volt bg-volt text-ink"
                : "border-line text-mist hover:border-volt hover:text-snow"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map(({ name, Icon, color, level }) => (
            <motion.li
              key={name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -4 }}
              className="group rounded-xl border border-line bg-panel p-5 transition-shadow"
              style={{ "--c": color }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 28px -8px ${color}`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div className="flex items-center gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ink"
                  style={{ color }}
                >
                  <Icon size={26} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold">{name}</h3>
                    <span className="text-xs text-mist">{label(level)}</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: color }}
                    />
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}