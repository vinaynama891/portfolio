import React from 'react';
import { ArrowRight, Code2, Sparkles, FileCode2, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Custom SVG Icons for requested Core Tech Stack: MongoDB, ExpressJS, ReactJS, NodeJS, SQL, Java, Git, GitHub
const techIcons = {
  mongodb: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#47A248">
      <path d="M12 0s-5.523 5.488-5.523 11.838c0 4.22 2.378 7.842 5.523 9.683 3.145-1.841 5.523-5.463 5.523-9.683C17.523 5.488 12 0 12 0zm.482 23.864c-.15.086-.33.136-.52.136s-.37-.05-.52-.136l-.004-.002c-.066-.039-.124-.09-.168-.152l-.002-.003c-.046-.067-.074-.146-.074-.231v-2.02c0-.18.106-.34.27-.41l.004-.002c.15-.065.32-.095.49-.095s.34.03.49.095l.004.002c.164.07.27.23.27.41v2.02c0 .085-.028.164-.074.231l-.002.003c-.044.062-.102.113-.168.152l-.004.002z" />
    </svg>
  ),
  express: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#FFFFFF">
      <text x="50%" y="65%" dominantBaseline="middle" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold" fontFamily="monospace">ex</text>
    </svg>
  ),
  react: (
    <svg className="w-5 h-5 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.8">
      <ellipse cx="12" cy="12" rx="10" ry="4.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
    </svg>
  ),
  node: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#339933">
      <path d="M12 1.838l9.645 5.568v11.138L12 24.113l-9.645-5.569V7.406L12 1.838zM12 4.14L4.355 8.553v8.824L12 21.79l7.645-4.413V8.553L12 4.14z" />
      <path d="M12 8l4 2.3v4.6L12 17.2l-4-2.3v-4.6L12 8z" fill="#339933" />
    </svg>
  ),
  sql: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#336791">
      <path d="M12 2C6.48 2 2 4.02 2 6.5v11C2 19.98 6.48 22 12 22s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zm0 3c4.14 0 8 1.34 8 1.5S16.14 8 12 8 4 6.66 4 6.5 7.86 5 12 5zm0 5c4.14 0 8 1.34 8 1.5v2.2c-1.85 1.15-4.8 1.8-8 1.8s-6.15-.65-8-1.8V11.5C4 11.34 7.86 10 12 10zm0 5c4.14 0 8 1.34 8 1.5v2.2c-1.85 1.15-4.8 1.8-8 1.8s-6.15-.65-8-1.8V16.5c0-.16 3.86-1.5 8-1.5z" />
    </svg>
  ),
  java: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#ED8B00">
      <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.87.186 4.969-.199 0 0 .584.348 1.401.597-2.884 1.053-8.058.47-7.023-1.112zm-1.042-3.23s-1.08.66.726.83c2.179.206 4.394.135 7.151-.284 0 0 .42.348 1.066.574-3.568.902-10.222.684-8.943-1.12zm9.362-2.871c.883 1.01-1.01 2.383-1.01 2.383s3.473-1.777 1.862-3.328c-1.393-1.336-3.284.14-5.32 1.348-1.579.936-3.136 1.859-4.832.969 0 0-.616.489.516.899 2.502.906 5.568.106 8.784-2.271zm-7.617-4.801c1.373 1.488-.135 2.861-.135 2.861s3.948-2.091 1.942-3.879c-1.636-1.464-3.816.03-6.223 1.428-1.897 1.096-3.791 2.186-5.83 1.139 0 0-.742.574.622 1.053 3.011 1.059 6.702.127 9.624-2.602z"/>
    </svg>
  ),
  git: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#F05032">
      <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.216 1.378-.073 1.888.437.514.514.655 1.25.432 1.897l2.658 2.658c.647-.223 1.384-.082 1.897.432.712.713.712 1.868 0 2.58-.714.715-1.868.715-2.583 0-.525-.526-.662-1.277-.42-1.93l-2.476-2.477c-.204.053-.418.083-.64.083-.43 0-.832-.164-1.135-.467-.416-.416-.547-1.012-.392-1.588L8.683 4.218 1.454 11.45c-.604.604-.604 1.582 0 2.187l10.48 10.48c.604.604 1.581.604 2.186 0l10.426-10.428c.605-.603.605-1.58 0-2.185z"/>
    </svg>
  ),
  github: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#FFFFFF">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
};

export default function Hero({ onOpenContact }) {
  const { profile, techRibbon } = portfolioData;

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Background Decorative Glow Circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-violet/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Role Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-violet/15 border border-brand-violet/30 text-brand-violet text-xs font-semibold uppercase tracking-wider shadow-lg shadow-purple-950/50">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{profile.roleBadge}</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              {profile.headlinePart1}{' '}
              <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
                {profile.headlineName}
              </span>
              <br />
              <span className="text-slate-300 font-bold text-3xl sm:text-4xl lg:text-5xl block mt-2">
                {profile.headlinePart2}
              </span>
            </h1>

            {/* Bio */}
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              {profile.bio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenContact}
                className="py-4 px-8 rounded-2xl font-semibold text-sm text-white btn-primary-glow flex items-center gap-3 cursor-pointer shadow-lg shadow-purple-900/50"
              >
                <span>Hire Me Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#projects"
                className="py-4 px-8 rounded-2xl font-semibold text-sm text-slate-200 bg-dark-900 border border-white/10 hover:border-brand-violet/50 hover:bg-dark-850 transition-all flex items-center gap-2"
              >
                <Code2 className="w-4 h-4 text-brand-violet" />
                <span>Explore Work</span>
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 px-8 rounded-2xl font-semibold text-sm text-slate-200 bg-dark-900 border border-white/10 hover:border-emerald-500/50 hover:bg-dark-850 transition-all flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>Resume</span>
              </a>
            </div>

            {/* Core Tech Stack Icons */}
            <div className="pt-6 border-t border-white/10">
              <p className="text-xs uppercase font-semibold text-slate-400 tracking-wider mb-3">
                Core Tech Stack
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {techRibbon.map((tech) => (
                  <div
                    key={tech.name}
                    title={tech.name}
                    className="group relative p-3.5 rounded-2xl bg-dark-900 border border-white/10 hover:border-brand-violet/60 hover:bg-dark-850 transition-all cursor-pointer flex items-center gap-2.5 shadow-lg hover:shadow-brand-violet/20 hover:scale-105"
                  >
                    {techIcons[tech.icon] || <Code2 className="w-5 h-5 text-brand-violet" />}
                    <span className="text-xs font-semibold font-mono text-slate-200">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Developer Photo Container with Integrated Code Snippet Box */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            
            {/* Developer Portrait Avatar Frame */}
            <div className="w-full relative rounded-3xl p-1.5 bg-gradient-to-tr from-brand-violet via-indigo-500 to-purple-600 shadow-2xl shadow-purple-950/80 group">
              <div className="relative rounded-[22px] overflow-hidden bg-dark-950">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-[360px] sm:h-[400px] object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay Ambient Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-80" />

                {/* Floating Status Pill */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-dark-950/80 backdrop-blur-md border border-white/15 flex items-center gap-2 shadow-lg">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-[11px] font-semibold text-white">Available for Work</span>
                </div>
              </div>

              {/* Integrated Floating Developer Code Box */}
              <div className="mt-[-40px] relative z-20 mx-3 rounded-2xl bg-dark-950/90 backdrop-blur-xl border border-purple-500/40 p-4 shadow-2xl shadow-purple-950/90 text-left font-mono text-xs sm:text-sm space-y-1.5">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[10px] text-slate-400 tracking-wider uppercase">developer.js</span>
                </div>

                <div>
                  <span className="text-purple-400 font-bold">const</span>{' '}
                  <span className="text-blue-400 font-bold">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">name:</span>{' '}
                  <span className="text-emerald-400 font-medium">"{profile.name}"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">role:</span>{' '}
                  <span className="text-emerald-400 font-medium">"Full Stack Web Developer"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">status:</span>{' '}
                  <span className="text-emerald-400 font-medium">"Available for Projects"</span>
                </div>
                <div>&#125;;</div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
