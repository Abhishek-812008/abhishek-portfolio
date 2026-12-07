const tools = [
  "GitLab CI/CD", "AWS", "Linux", "Git", "Shell scripting",
  "Python", "SQL", "Java", "React",
];

const fade = "linear-gradient(to right, transparent, black 10%, black 90%, transparent)";

export default function ToolsMarquee() {
  const row = [...tools, ...tools];
  return (
    <div
      className="marquee overflow-hidden border-y border-line py-5"
      style={{ WebkitMaskImage: fade, maskImage: fade }}
    >
      <ul className="marquee-track flex w-max gap-4">
        {row.map((t, i) => (
          <li key={i} className="whitespace-nowrap rounded-full border border-line bg-panel px-5 py-2 text-sm text-snow">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}