import { CheckCircle } from "lucide-react";
import { SKILL_CATEGORIES } from "../../data/portfolioData";

export default function Skills() {
  const accentBorders = [
    "border-t-indigo-600",
    "border-t-zinc-900",
    "border-t-zinc-500",
    "border-t-indigo-400",
  ];

  const accentIcons = [
    "text-indigo-600",
    "text-zinc-900",
    "text-zinc-500",
    "text-indigo-400",
  ];

  return (
    <section id="skills" className="border-b border-zinc-200 bg-zinc-50/30 py-14 sm:py-20 px-4 sm:px-8 lg:px-12">
      <div className="w-full max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">04 / Technical Matrix</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
            Hard Skills & Capabilities
          </h2>
          <p className="mt-3 sm:mt-4 text-zinc-500 font-medium text-xs sm:text-sm leading-relaxed">
            A comprehensive overview of my tech stack, frameworks, database systems, and development processes.
          </p>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, idx) => {
            const borderTheme = accentBorders[idx % accentBorders.length];
            const iconTheme = accentIcons[idx % accentIcons.length];
            return (
              <div
                key={idx}
                className={`rounded-lg border border-zinc-200 border-t-4 ${borderTheme} bg-white p-5 sm:p-6 shadow-sm transition-all duration-150 hover:shadow-md hover:border-zinc-300`}
              >
                <h3 className="font-display text-xs font-bold uppercase tracking-widest text-zinc-900 pb-3 border-b border-zinc-100">
                  {category.title}
                </h3>
                
                <ul className="mt-5 sm:mt-6 space-y-3 sm:space-y-3.5">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2.5">
                      <CheckCircle className={`h-4 w-4 shrink-0 ${iconTheme}`} />
                      <span className="font-sans text-xs font-semibold text-zinc-700">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
