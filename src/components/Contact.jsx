import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { profile } from "../data/portfolio.js";
import MatrixRain from "./MatrixRain.jsx";

const links = [
  { label: "GitHub", href: profile.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FaEnvelope },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <MatrixRain opacity={0.3} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />

      <div className="section relative flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-sm uppercase tracking-[0.4em] text-volt"
        >
          Get in touch
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-4 text-5xl font-extrabold uppercase tracking-tight sm:text-8xl"
        >
          Let's <span className="text-volt">connect.</span>
        </motion.h2>

        <ul className="mt-10 flex items-center gap-8">
          {links.map(({ label, href, Icon }, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <motion.a
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.25, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="block text-mist transition-colors hover:text-volt"
              >
                <Icon size={36} />
              </motion.a>
            </motion.li>
          ))}
        </ul>

        <p className="mt-8 max-w-md text-mist">
          Open to DevOps, cloud and developer roles. Send me an email and I'll reply within a day or two.
        </p>

        <motion.a
          href={`mailto:${profile.email}`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="relative mt-8 inline-flex items-center rounded-full bg-volt px-10 py-4 text-sm font-bold uppercase tracking-widest text-ink shadow-[0_0_30px_-4px_#5B9DFF]"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-volt opacity-20" />
          <span className="relative">Send via email ↗</span>
        </motion.a>
      </div>
    </section>
  );
}