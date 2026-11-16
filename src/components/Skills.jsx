import React from 'react';
import { Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Custom SVG Icons for requested Core Skills
const skillSvgIcons = {
  mongodb: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#47A248">
      <path d="M12 0s-5.523 5.488-5.523 11.838c0 4.22 2.378 7.842 5.523 9.683 3.145-1.841 5.523-5.463 5.523-9.683C17.523 5.488 12 0 12 0zm.482 23.864c-.15.086-.33.136-.52.136s-.37-.05-.52-.136l-.004-.002c-.066-.039-.124-.09-.168-.152l-.002-.003c-.046-.067-.074-.146-.074-.231v-2.02c0-.18.106-.34.27-.41l.004-.002c.15-.065.32-.095.49-.095s.34.03.49.095l.004.002c.164.07.27.23.27.41v2.02c0 .085-.028.164-.074.231l-.002.003c-.044.062-.102.113-.168.152l-.004.002z" />
    </svg>
  ),
  express: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#FFFFFF">
      <text x="50%" y="65%" dominantBaseline="middle" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="bold" fontFamily="monospace">ex</text>
    </svg>
  ),
  react: (
    <svg className="w-6 h-6 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.8">
      <ellipse cx="12" cy="12" rx="10" ry="4.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
    </svg>
  ),
  node: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#339933">
      <path d="M12 1.838l9.645 5.568v11.138L12 24.113l-9.645-5.569V7.406L12 1.838zM12 4.14L4.355 8.553v8.824L12 21.79l7.645-4.413V8.553L12 4.14z" />
      <path d="M12 8l4 2.3v4.6L12 17.2l-4-2.3v-4.6L12 8z" fill="#339933" />
    </svg>
  ),
  sql: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#336791">
      <path d="M12 2C6.48 2 2 4.02 2 6.5v11C2 19.98 6.48 22 12 22s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zm0 3c4.14 0 8 1.34 8 1.5S16.14 8 12 8 4 6.66 4 6.5 7.86 5 12 5zm0 5c4.14 0 8 1.34 8 1.5v2.2c-1.85 1.15-4.8 1.8-8 1.8s-6.15-.65-8-1.8V11.5C4 11.34 7.86 10 12 10zm0 5c4.14 0 8 1.34 8 1.5v2.2c-1.85 1.15-4.8 1.8-8 1.8s-6.15-.65-8-1.8V16.5c0-.16 3.86-1.5 8-1.5z" />
    </svg>
  ),
  java: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#ED8B00">
      <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.87.186 4.969-.199 0 0 .584.348 1.401.597-2.884 1.053-8.058.47-7.023-1.112zm-1.042-3.23s-1.08.66.726.83c2.179.206 4.394.135 7.151-.284 0 0 .42.348 1.066.574-3.568.902-10.222.684-8.943-1.12zm9.362-2.871c.883 1.01-1.01 2.383-1.01 2.383s3.473-1.777 1.862-3.328c-1.393-1.336-3.284.14-5.32 1.348-1.579.936-3.136 1.859-4.832.969 0 0-.616.489.516.899 2.502.906 5.568.106 8.784-2.271zm-7.617-4.801c1.373 1.488-.135 2.861-.135 2.861s3.948-2.091 1.942-3.879c-1.636-1.464-3.816.03-6.223 1.428-1.897 1.096-3.791 2.186-5.83 1.139 0 0-.742.574.622 1.053 3.011 1.059 6.702.127 9.624-2.602z"/>
    </svg>
  ),
  git: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#F05032">
      <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.216 1.378-.073 1.888.437.514.514.655 1.25.432 1.897l2.658 2.658c.647-.223 1.384-.082 1.897.432.712.713.712 1.868 0 2.58-.714.715-1.868.715-2.583 0-.525-.526-.662-1.277-.42-1.93l-2.476-2.477c-.204.053-.418.083-.64.083-.43 0-.832-.164-1.135-.467-.416-.416-.547-1.012-.392-1.588L8.683 4.218 1.454 11.45c-.604.604-.604 1.582 0 2.187l10.48 10.48c.604.604 1.581.604 2.186 0l10.426-10.428c.605-.603.605-1.58 0-2.185z"/>
    </svg>
  ),
  github: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#FFFFFF">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-20 md:py-28 relative bg-dark-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-violet/15 border border-brand-violet/30 text-brand-violet text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Core Technologies & Frameworks
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A specialized overview of the core technologies I utilize to build modern, high-performance web applications.
          </p>
        </div>

        {/* Clean Skill Cards Grid (No Progress Bars or Percentages) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="glass-card glass-card-hover rounded-2xl p-6 border border-white/10 relative overflow-hidden group text-left flex items-center gap-4"
            >
              {/* Icon Container */}
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm shadow-md shrink-0 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${skill.color}15`, border: `1px solid ${skill.color}30` }}
              >
                {skillSvgIcons[skill.icon] || <Cpu className="w-6 h-6 text-brand-violet" />}
              </div>

              {/* Title & Category */}
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-brand-violet transition-colors">
                  {skill.name}
                </h3>
                <span className="text-xs text-slate-400 font-mono block mt-0.5">
                  {skill.category}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
