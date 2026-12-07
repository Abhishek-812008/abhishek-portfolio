import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { projects } from "../data/portfolio.js";

function TiltCard({ children }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 200, damping: 20 });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-panel transition-colors hover:border-volt/60"
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="text-3xl font-bold">Projects</h2>
      <p className="mt-3 max-w-lg text-mist">Things I've built, from database to interface.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <TiltCard>
              <div className="relative h-44 w-full bg-gradient-to-br from-volt/30 to-ink">
                {p.image && (
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    className="h-full w-full object-cover"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-amber">
                  {p.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-volt">{p.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{p.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-xs text-snow">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded bg-ink px-2 py-1">{t}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                  {p.live && <a className="text-volt hover:underline" href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
                  {p.video && <a className="text-amber hover:underline" href={p.video} target="_blank" rel="noreferrer">Demo video</a>}
                  {p.repo && <a className="text-snow hover:underline" href={p.repo} target="_blank" rel="noreferrer">Source code</a>}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}