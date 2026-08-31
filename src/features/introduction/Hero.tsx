import { MouseEvent } from "react";
import { ArrowDown, Mail, Cpu } from "lucide-react";
import { motion } from "motion/react";
import { PERSONAL_INFO } from "../../data/portfolioData";

export default function Hero() {
  const scrollToId = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const isDesktop = window.innerWidth >= 1024;
    const scrollContainer = document.getElementById("main-content-scroll");
    const el = document.getElementById(id);
    if (!el) return;

    if (isDesktop && scrollContainer) {
      const containerRect = scrollContainer.getBoundingClientRect();
      const targetRect = el.getBoundingClientRect();
      const relativeTop = targetRect.top - containerRect.top + scrollContainer.scrollTop;
      scrollContainer.scrollTo({ top: relativeTop, behavior: "smooth" });
    } else {
      const headerOffset = 76;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative flex min-h-[80vh] lg:min-h-[85vh] flex-col justify-center bg-white py-14 sm:py-20 md:py-28 border-b border-zinc-200 px-4 sm:px-8 lg:px-12 overflow-hidden select-none">
      {/* Blueprint Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f4f4f5_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f5_1px,transparent_1px)] bg-[size:3rem_3rem] sm:bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-70 pointer-events-none" />
      
      {/* Soft Violet Radial Orb */}
      <div className="absolute -top-40 -right-40 w-80 sm:w-96 h-80 sm:h-96 bg-indigo-50/30 rounded-full blur-3xl pointer-events-none" />
 
      <div className="relative w-full max-w-4xl z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-md border border-black bg-black px-2.5 sm:px-3 py-1 font-mono text-[9px] font-bold tracking-widest uppercase text-white shadow-xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="truncate">STATUS: OPEN FOR WORK CONTRACTS</span>
        </motion.div>
 
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05, ease: "easeOut" }}
          className="mt-6 font-display text-3xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-zinc-900 leading-[1.15] sm:leading-tight"
        >
          Building high-performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-zinc-900">digital architectures</span> with razor-sharp precision.
        </motion.h1>
 
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.1, ease: "easeOut" }}
          className="mt-5 sm:mt-6 text-sm sm:text-base md:text-lg leading-relaxed text-zinc-500 max-w-2xl font-medium"
        >
          Hi, I'm <strong className="font-bold text-zinc-900">{PERSONAL_INFO.name}</strong>. {PERSONAL_INFO.tagline}
        </motion.p>
 
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.15, ease: "easeOut" }}
          className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => scrollToId(e, "projects")}
            className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-zinc-900 px-4 sm:px-5 py-3 text-xs font-bold tracking-widest uppercase text-zinc-50 hover:bg-zinc-900/90 transition-colors shadow-xs cursor-pointer select-none"
          >
            Selected Works
            <ArrowDown className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#contact"
            onClick={(e) => scrollToId(e, "contact")}
            className="inline-flex items-center justify-center gap-2.5 rounded-md border border-zinc-200 bg-white/70 px-4 sm:px-5 py-3 text-xs font-bold tracking-widest uppercase text-zinc-900 hover:bg-zinc-50 transition-colors cursor-pointer select-none"
          >
            Start Conversation
            <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-indigo-600" />
          </a>
        </motion.div>
      </div>
 
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.25 }}
        className="relative mt-14 sm:mt-20 border-t border-zinc-100 pt-6 sm:pt-8 w-full max-w-4xl z-10"
      >
        <div className="grid grid-cols-2 gap-4 sm:gap-6 sm:grid-cols-4">
          <div className="border-l-2 border-zinc-200 pl-3 sm:pl-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-semibold text-zinc-400">Current Base</p>
            <p className="mt-1 font-sans text-xs font-bold text-zinc-900">Gurgaon, Haryana</p>
          </div>
          <div className="border-l-2 border-zinc-200 pl-3 sm:pl-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-semibold text-zinc-400">Affiliation</p>
            <p className="mt-1 font-sans text-xs font-bold text-zinc-900">Digital Web Solutions</p>
          </div>
          <div className="border-l-2 border-zinc-200 pl-3 sm:pl-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-semibold text-zinc-400">Focus Core</p>
            <p className="mt-1 font-sans text-xs font-bold text-zinc-900">PHP, Laravel, WordPress & Backend</p>
          </div>
          <div className="border-l-2 border-indigo-600 pl-3 sm:pl-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-semibold text-zinc-400">Bookings</p>
            <p className="mt-1 font-sans text-xs font-bold text-indigo-600">Open for Contracts</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
