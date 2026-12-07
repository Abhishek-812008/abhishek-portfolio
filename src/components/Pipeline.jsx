import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const stages = ["Commit", "GitLab", "Build", "Test", "AWS"];

// The hero's signature element: a live-looking CI/CD run that loops.
export default function Pipeline() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % (stages.length + 1)), 1300);
    return () => clearInterval(t);
  }, []);

  const done = active === stages.length;

  return (
    <div className="glass w-full max-w-sm rounded-2xl border border-line p-5" aria-label="Animated CI/CD pipeline">
      <div className="mb-4 flex items-center justify-between text-xs text-mist">
        <span>pipeline #{done ? "passed" : "running"}</span>
        <span className={done ? "text-emerald-400" : "text-amber"}>{done ? "Deployed" : "In progress"}</span>
      </div>
      <ol className="space-y-3">
        {stages.map((s, i) => {
          const state = i < active ? "done" : i === active ? "run" : "wait";
          return (
            <li key={s} className="flex items-center gap-3">
              <motion.span
                animate={{ scale: state === "run" ? [1, 1.25, 1] : 1 }}
                transition={{ repeat: state === "run" ? Infinity : 0, duration: 1 }}
                className={`h-3 w-3 rounded-full ${
                  state === "done" ? "bg-emerald-400" : state === "run" ? "bg-amber" : "bg-line"
                }`}
              />
              <span className={state === "wait" ? "text-mist" : "text-snow"}>{s}</span>
              <span className="ml-auto text-xs text-mist">
                {state === "done" ? "passed" : state === "run" ? "running" : "queued"}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
