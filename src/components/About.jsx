import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { profile, stats } from "../data/portfolio.js";

function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= to) clearInterval(t);
    }, 900 / to);
    return () => clearInterval(t);
  }, [inView, to]);
  return <span ref={ref}>{n}+</span>;
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">About me</h2>
          <p className="mt-6 max-w-xl leading-relaxed text-mist">{profile.about}</p>
          <dl className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="border-l-2 border-volt pl-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold">
                  <Counter to={s.value} />
                </dd>
                <p className="text-sm text-mist">{s.label}</p>
              </div>
            ))}
          </dl>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center md:justify-end"
        >
          <img
            src={profile.photo}
            alt={profile.name}
            className="h-auto w-full max-w-sm object-contain"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}