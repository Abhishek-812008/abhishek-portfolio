import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { timeline } from "../data/portfolio.js";
import MatrixRain from "./MatrixRain.jsx";

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const fill = useTransform(p, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative overflow-hidden">
      <MatrixRain opacity={0.25} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />

      <div className="section relative">
        <p className="font-mono text-sm uppercase tracking-[0.4em] text-volt">Academic journey</p>

        <ol ref={ref} className="relative mt-12 ml-3">
          {/* base line */}
          <div className="absolute left-0 top-0 h-full w-0.5 bg-line" />
          {/* filling line */}
          <motion.div style={{ height: fill }} className="absolute left-0 top-0 w-0.5 bg-volt shadow-[0_0_12px_#5B9DFF]" />
          {/* live moving point */}
          <motion.div
            style={{ top: fill }}
            className="absolute left-0 -ml-[5px] -mt-[5px] h-3 w-3 rounded-full bg-white shadow-[0_0_16px_4px_#5B9DFF]"
          />

          {timeline.map((t, i) => (
            <motion.li
              key={t.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="relative pb-14 pl-10 last:pb-0"
            >
              {/* node with pulsing ring */}
              <span className="absolute left-0 top-1 -ml-[10px] flex h-5 w-5 items-center justify-center">
                <span className={`absolute inline-flex h-full w-full animate-ping rounded-full bg-volt ${t.current ? "opacity-70" : "opacity-30"}`} />
                <span className="relative h-5 w-5 rounded-full border-2 border-volt bg-ink">
                  <span className="absolute inset-1 rounded-full bg-white" />
                </span>
              </span>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="flex items-center gap-1.5 rounded-full border border-volt/40 bg-volt/10 px-3 py-1 uppercase tracking-widest text-volt">
                  <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                  {t.tag}
                </span>
                {t.badges.map((b) => (
                  <span key={b} className="rounded-full border border-line px-3 py-1 text-mist">{b}</span>
                ))}
              </div>

              <p className="mt-4 font-mono text-sm tracking-widest text-mist">{t.when}</p>
              <h3 className="mt-1 text-2xl font-bold">{t.title}</h3>
              <p className="mt-1 text-mist">{t.org}</p>
              <p className="mt-4 max-w-2xl border-l-2 border-volt/50 pl-4 italic text-mist">{t.note}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}