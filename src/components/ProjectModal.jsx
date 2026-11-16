import React from 'react';
import { X, ExternalLink, Github, Sparkles, CheckCircle2, Code2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-dark-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl rounded-3xl bg-dark-900 border border-purple-500/30 p-6 sm:p-8 shadow-2xl shadow-purple-950/90 z-10 animate-fadeIn text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-dark-950 border border-white/10 text-slate-400 hover:text-white hover:border-brand-violet/50 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Badge & Title */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-brand-violet/15 border border-brand-violet/30 text-brand-violet text-xs font-semibold uppercase tracking-wider">
              {project.badge}
            </span>
            <span className="text-xs font-mono text-slate-400">Project #{project.number}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {project.title}
          </h2>
        </div>

        {/* Deep Dive Description */}
        <div className="space-y-4 mb-8">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Overview & Architecture
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed bg-dark-950 p-4 rounded-2xl border border-white/5">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Technologies Used */}
        <div className="space-y-3 mb-8">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Tech Stack Included
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-xl bg-dark-950 border border-brand-violet/20 text-purple-300 text-xs font-mono flex items-center gap-1.5"
              >
                <Code2 className="w-3.5 h-3.5 text-brand-violet" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Live Links */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-white/10">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto py-3.5 px-6 rounded-xl font-medium text-sm text-white btn-primary-glow flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Visit Live Demo</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto py-3.5 px-6 rounded-xl font-medium text-sm text-slate-200 bg-dark-950 border border-white/10 hover:border-white/30 flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          )}
        </div>

      </div>
    </div>
  );
}
