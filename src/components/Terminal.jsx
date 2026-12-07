import { useEffect, useState } from "react";

const lines = [
  "$ git push origin main",
  "> GitLab pipeline triggered",
  "$ aws s3 sync dist s3://my-portfolio",
  "> Deployed successfully",
];

export default function Terminal() {
  const [shown, setShown] = useState([]);
  const [typing, setTyping] = useState("");
  const [i, setI] = useState(0);
  const [c, setC] = useState(0);

  useEffect(() => {
    if (i >= lines.length) {
      const reset = setTimeout(() => {
        setShown([]); setTyping(""); setI(0); setC(0);
      }, 2500);
      return () => clearTimeout(reset);
    }
    const line = lines[i];
    if (c < line.length) {
      const t = setTimeout(() => { setTyping(line.slice(0, c + 1)); setC(c + 1); }, 45);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setShown((s) => [...s, line]); setTyping(""); setI(i + 1); setC(0);
    }, 500);
    return () => clearTimeout(t);
  }, [i, c]);

  const color = (l) => (l.startsWith(">") ? "text-emerald-400" : "text-snow");

  return (
    <div className="glass h-44 w-full rounded-2xl border border-line p-5 font-mono text-sm" aria-hidden="true">
      <div className="mb-3 flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
      </div>
      {shown.map((l, idx) => (
        <p key={idx} className={color(l)}>{l}</p>
      ))}
      {i < lines.length && (
        <p className={color(lines[i])}>
          {typing}
          <span className="animate-pulse">|</span>
        </p>
      )}
    </div>
  );
}