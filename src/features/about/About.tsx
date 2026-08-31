import { Briefcase, Calendar, GraduationCap, Globe } from "lucide-react";
import { PERSONAL_INFO, EXPERIENCES } from "../../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="border-b border-zinc-200 bg-white py-14 sm:py-20 px-4 sm:px-8 lg:px-12">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          
          <div className="lg:col-span-5 space-y-8 sm:space-y-10">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">02 / Biography</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
                Background & Motivation
              </h2>
              <p className="mt-4 sm:mt-6 font-sans text-xs sm:text-sm leading-relaxed text-zinc-500 font-medium">
                {PERSONAL_INFO.aboutMe}
              </p>
            </div>

            <div className="border-t border-zinc-200 pt-6 sm:pt-8">
              <h3 className="flex items-center gap-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-900">
                <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5 text-indigo-500" />
                Education Keynote
              </h3>
              <div className="mt-4 space-y-3 sm:space-y-4">
                {PERSONAL_INFO.education.map((edu, idx) => (
                  <div key={idx} className="rounded-lg border border-zinc-200 bg-zinc-50/50 p-3.5 sm:p-4">
                    <p className="font-mono text-[9px] font-bold text-zinc-400 uppercase tracking-widest">{edu.duration}</p>
                    <h4 className="font-sans text-xs sm:text-sm font-bold text-zinc-900 mt-1">{edu.degree}</h4>
                    <p className="font-sans text-xs text-zinc-500 font-medium">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-200 pt-6 sm:pt-8">
              <h3 className="flex items-center gap-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-900">
                <Globe className="h-4 w-4 sm:h-5 sm:w-5 text-indigo-500" />
                Languages Spoken
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5 sm:gap-3">
                {PERSONAL_INFO.languages.map((lang, idx) => (
                  <div key={idx} className="inline-flex items-center gap-1.5 sm:gap-2 rounded-md border border-zinc-200 bg-zinc-50/50 px-3 py-1.5 font-sans text-xs text-zinc-700 font-medium">
                    <span>{lang.name}</span>
                    <span className="text-zinc-400 font-normal">({lang.proficiency})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div id="experience" className="lg:col-span-7">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">03 / Chronology</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
              Professional Journey
            </h2>

            <div className="mt-8 relative border-l border-zinc-200 pl-4 sm:pl-6 ml-2 sm:ml-1 space-y-6 sm:space-y-8">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="relative group -ml-3 sm:-ml-4 p-4 sm:p-5 rounded-lg hover:bg-zinc-50/50 border border-transparent hover:border-zinc-200 transition-all duration-150">
                  <div className="absolute -left-[23px] sm:-left-[31px] top-6 flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center rounded-full border border-zinc-350 bg-white group-hover:border-indigo-600 group-hover:bg-indigo-600 transition-all duration-150 shadow-2xs">
                    <div className="h-1.5 w-1.5 rounded-full bg-zinc-400 group-hover:bg-white transition-colors" />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-zinc-400 group-hover:text-indigo-600 transition-colors" />
                      <span className="font-sans text-xs font-bold text-zinc-400 uppercase tracking-wider">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                      <span className="font-sans text-xs font-bold text-indigo-600 font-mono">{exp.duration.toUpperCase()}</span>
                    </div>
                  </div>

                  <h3 className="mt-2 font-sans text-base sm:text-lg font-bold tracking-tight text-zinc-900 leading-snug group-hover:text-indigo-950">
                    {exp.role}
                  </h3>
                  <p className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest">{exp.location}</p>

                  <ul className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3">
                    {exp.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2 text-xs sm:text-sm leading-relaxed text-zinc-500 font-medium">
                        <span className="mt-1.5 sm:mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/60" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
                    {exp.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white px-2 sm:px-2.5 py-1 font-mono text-[9px] font-bold tracking-wider text-zinc-500 hover:text-zinc-900 uppercase border border-zinc-200 transition-colors shadow-2xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
