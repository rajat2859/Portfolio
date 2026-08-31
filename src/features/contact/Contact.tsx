import { useState } from "react";
import { Mail, Phone, MapPin, Sparkles, Github, Copy, Check, ArrowUpRight, MessageSquareCode } from "lucide-react";
import { PERSONAL_INFO } from "../../data/portfolioData";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.contact.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="bg-white py-14 sm:py-20 px-4 sm:px-8 lg:px-12 border-b border-zinc-200">
      <div className="w-full max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">05 / Get in Touch</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
            Let's Connect & Collaborate
          </h2>
          <p className="mt-3 sm:mt-4 text-zinc-500 leading-relaxed text-xs sm:text-sm font-medium">
            Available for software engineering contracts, custom web development, WordPress builds, React architectures, and technical consultations. Reach out directly through any of the channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Email Direct Channel */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/40 p-6 flex flex-col justify-between hover:border-zinc-300 hover:shadow-xs transition-all">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-white text-indigo-600 shadow-2xs">
                  <Mail className="h-5 w-5" />
                </div>
                <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                  Primary Channel
                </span>
              </div>
              <h3 className="font-display text-sm font-bold text-zinc-900 uppercase tracking-wider mt-5">Email Address</h3>
              <p className="mt-1 font-mono text-xs font-semibold text-zinc-800 break-all select-all">
                {PERSONAL_INFO.contact.email}
              </p>
              <p className="mt-2 text-xs text-zinc-500 font-medium leading-relaxed">
                Expect responses within 24 business hours for quotes, RFPs, and contract discussions.
              </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-zinc-200/80 flex items-center gap-2">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-zinc-900 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-zinc-800 transition-colors"
              >
                <span>Compose Mail</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1 rounded-md border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
                title="Copy email address"
              >
                {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span className="font-mono text-[11px]">{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* Phone / Message Direct Channel */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/40 p-6 flex flex-col justify-between hover:border-zinc-300 hover:shadow-xs transition-all">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-white text-indigo-600 shadow-2xs">
                  <Phone className="h-5 w-5" />
                </div>
                <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-500 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded">
                  Direct Line
                </span>
              </div>
              <h3 className="font-display text-sm font-bold text-zinc-900 uppercase tracking-wider mt-5">Phone / WhatsApp</h3>
              <p className="mt-1 font-mono text-xs font-semibold text-zinc-800">
                {PERSONAL_INFO.contact.phone}
              </p>
              <p className="mt-2 text-xs text-zinc-500 font-medium leading-relaxed">
                Direct phone inquiries and messaging for urgent project consultations and scheduling.
              </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-zinc-200/80 flex items-center gap-2">
              <a
                href={`tel:${PERSONAL_INFO.contact.phone.replace(/\s+/g, '')}`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-zinc-900 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-zinc-800 transition-colors"
              >
                <span>Call Directly</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                onClick={handleCopyPhone}
                className="inline-flex items-center justify-center gap-1 rounded-md border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
                title="Copy phone number"
              >
                {copiedPhone ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span className="font-mono text-[11px]">{copiedPhone ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* Location & Code Profile */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/40 p-6 flex flex-col justify-between hover:border-zinc-300 hover:shadow-xs transition-all">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-white text-indigo-600 shadow-2xs">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                  IST (UTC+5:30)
                </span>
              </div>
              <h3 className="font-display text-sm font-bold text-zinc-900 uppercase tracking-wider mt-5">Location & Hub</h3>
              <p className="mt-1 font-sans text-xs font-bold text-zinc-800">
                {PERSONAL_INFO.contact.location}
              </p>
              <p className="mt-2 text-xs text-zinc-500 font-medium leading-relaxed">
                Available for remote worldwide engagements across US, Europe, NZ/AU, and Asia timezones.
              </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-zinc-200/80">
              <a
                href={PERSONAL_INFO.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-zinc-800 hover:bg-zinc-50 hover:border-zinc-400 transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>Visit GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Availability Banner */}
        <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200/70 mt-0.5">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-zinc-900">
                Active Contract Availability
              </h4>
              <p className="text-xs text-zinc-500 font-medium mt-0.5">
                Ready to take on new full-stack, frontend, WordPress, or performance optimization projects.
              </p>
            </div>
          </div>
          <a
            href={`mailto:${PERSONAL_INFO.contact.email}?subject=Project%20Contract%20Inquiry`}
            className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-zinc-800 transition-colors shadow-xs"
          >
            <MessageSquareCode className="h-3.5 w-3.5" />
            <span>Initiate Project Inquiry</span>
          </a>
        </div>
      </div>
    </section>
  );
}
