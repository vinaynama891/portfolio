import React from 'react';
import { Award, ShieldCheck, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certificates() {
  const { certificates } = portfolioData;

  if (!certificates || certificates.length === 0) return null;

  return (
    <section id="certificates" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-violet/15 border border-brand-violet/30 text-brand-violet text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications & Achievements
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Professional certifications and technical credentials validating software engineering expertise.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className={`glass-card glass-card-hover rounded-3xl p-6 border ${cert.border || 'border-white/10'} flex flex-col justify-between text-left relative overflow-hidden group`}
            >
              {/* Top Badge & Award Icon */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-brand-violet/15 border border-brand-violet/30 flex items-center justify-center text-brand-violet shadow-lg group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-dark-950 border border-white/10 text-slate-300 text-xs font-mono">
                    {cert.date}
                  </span>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-brand-violet/10 text-brand-violet text-[11px] font-semibold tracking-wide uppercase">
                    {cert.badge}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-slate-400 text-sm font-medium">
                    Issued by <span className="text-slate-200">{cert.issuer}</span>
                  </p>
                </div>
              </div>

              {/* Credential Footer */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs">
                <div className="font-mono text-slate-500">
                  ID: <span className="text-slate-300">{cert.credentialId}</span>
                </div>

                <a
                  href={cert.verifyUrl}
                  className="py-2 px-3.5 rounded-xl bg-dark-950 border border-white/10 hover:border-brand-violet/50 text-slate-300 hover:text-white flex items-center gap-1.5 transition-all text-xs font-semibold"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3.5 h-3.5 text-brand-violet" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
