import React from 'react';
import { Calendar, Code2, Smile, Trophy, UserCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Calendar: Calendar,
  Code2: Code2,
  Smile: Smile,
  Trophy: Trophy,
};

export default function About({ onOpenContact }) {
  const { profile, stats } = portfolioData;

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Profile Avatar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 text-left">
          
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl p-1 bg-gradient-to-tr from-brand-violet to-indigo-500 shadow-2xl shadow-purple-950/80">
              <img
                src={profile.aboutImage || "/about.jpeg"}
                alt={profile.name}
                className="w-full h-full object-cover object-top rounded-[22px]"
              />
              <div className="absolute -bottom-3 -right-3 p-3 rounded-2xl bg-dark-950 border border-white/10 shadow-lg flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-bold text-white">Verified Developer</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-violet/15 border border-brand-violet/30 text-brand-violet text-xs font-semibold uppercase tracking-wider">
              <UserCheck className="w-3.5 h-3.5" />
              <span>About Me</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {profile.aboutHeading}
            </h2>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              {profile.aboutText}
            </p>
          </div>

        </div>

        {/* 4 Glassmorphism Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const IconComponent = iconMap[stat.icon] || Code2;
            return (
              <div
                key={stat.id}
                className={`glass-card glass-card-hover rounded-3xl p-6 border ${stat.border} relative overflow-hidden group text-left`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-40 group-hover:opacity-70 transition-opacity`} />

                <div className="relative z-10 space-y-4">
                  <div className={`w-12 h-12 rounded-2xl ${stat.iconBg} flex items-center justify-center shadow-lg`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="text-3xl font-black text-white tracking-tight">
                      {stat.value}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm font-medium mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-dark-900 via-purple-950/40 to-dark-900 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">Have a project in mind?</h3>
            <p className="text-slate-400 text-sm">Let's discuss how I can bring your ideas to reality with modern frontend architecture.</p>
          </div>
          <button
            onClick={onOpenContact}
            className="py-3 px-6 rounded-xl font-medium text-sm text-white btn-primary-glow shrink-0 cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Start a Conversation</span>
          </button>
        </div>

      </div>
    </section>
  );
}
