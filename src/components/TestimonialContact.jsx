import React from 'react';
import { Mail, Phone, Github, Linkedin, Send, Sparkles, MessageSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Custom SVG icons for LeetCode and GeeksForGeeks
const LeetCodeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
);

const GFGIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.79 3.79 0 0 1-2.135-2.078 3.571 3.571 0 0 1-.16-.677h3.679a.499.499 0 0 0 .5-.5v-1.2a.5.5 0 0 0-.5-.5h-3.679c.078-.253.2-.49.357-.706a3.79 3.79 0 0 1 1.938-1.372 4.51 4.51 0 0 1 3.116-.016c.412.147.79.358 1.104.695.231.213.422.465.565.745a.624.624 0 0 0 .551.325h1.227a.626.626 0 0 0 .567-.896 5.146 5.146 0 0 0-.904-1.397 5.94 5.94 0 0 0-1.673-1.263 6.835 6.835 0 0 0-4.756-.36 5.96 5.96 0 0 0-3.455 2.64 5.6 5.6 0 0 0-.607 1.605H10.34a.5.5 0 0 0-.5.5v1.2a.5.5 0 0 0 .5.5h1.616c.071.26.173.51.304.745a5.96 5.96 0 0 0 3.455 2.64 6.835 6.835 0 0 0 4.756-.36 5.94 5.94 0 0 0 1.673-1.263 5.146 5.146 0 0 0 .904-1.397.626.626 0 0 0-.567-.896h-1.227a.624.624 0 0 0-.551.325zM2.552 14.315c.143.28.334.532.565.745a3.691 3.691 0 0 0 1.104.695 4.51 4.51 0 0 0 3.116-.016 3.79 3.79 0 0 0 2.135-2.078c.064-.219.111-.445.139-.677H5.932a.499.499 0 0 1-.5-.5v-1.2a.5.5 0 0 1 .5-.5h3.679a3.571 3.571 0 0 0-.357-.706 3.79 3.79 0 0 0-1.938-1.372 4.51 4.51 0 0 0-3.116-.016 3.691 3.691 0 0 0-1.104.695 2.659 2.659 0 0 0-.565.745.624.624 0 0 1-.551.325H.753a.626.626 0 0 1-.567-.896 5.146 5.146 0 0 1 .904-1.397 5.94 5.94 0 0 1 1.673-1.263 6.835 6.835 0 0 1 4.756-.36 5.96 5.96 0 0 1 3.455 2.64c.249.487.44 1.003.587 1.605h1.78a.5.5 0 0 1 .5.5v1.2a.5.5 0 0 1-.5.5h-1.78a5.6 5.6 0 0 1-.587 1.605 5.96 5.96 0 0 1-3.455 2.64 6.835 6.835 0 0 1-4.756-.36 5.94 5.94 0 0 1-1.673-1.263A5.146 5.146 0 0 1 .186 14.89a.626.626 0 0 1 .567-.896h1.227a.624.624 0 0 1 .551.325z" />
  </svg>
);

export default function TestimonialContact({ onOpenContact }) {
  const { profile } = portfolioData;

  return (
    <section id="contact" className="py-20 md:py-28 relative bg-dark-950/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Container Card */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 text-left relative overflow-hidden space-y-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-violet/15 border border-brand-violet/30 text-brand-violet text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Let's Connect</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Ready to build something amazing?
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl">
                Have a project, freelance opportunity, or just want to connect? Reach out anytime!
              </p>
            </div>

            <button
              onClick={onOpenContact}
              className="py-4 px-8 rounded-2xl font-semibold text-sm text-white btn-primary-glow flex items-center gap-2 shrink-0 cursor-pointer shadow-lg shadow-purple-950/80"
            >
              <span>Send Direct Message</span>
              <Send className="w-4 h-4" />
            </button>
          </div>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-5 rounded-2xl bg-dark-950 border border-white/5 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-brand-violet/15 text-brand-violet flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-mono block uppercase tracking-wider">Email Address</span>
                <span className="text-sm font-semibold text-white">{profile.email}</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-dark-950 border border-white/5 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-brand-violet/15 text-brand-violet flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-mono block uppercase tracking-wider">Phone / WhatsApp</span>
                <span className="text-sm font-semibold text-white">{profile.phone}</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-dark-950 border border-white/5 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-brand-violet/15 text-brand-violet flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-mono block uppercase tracking-wider">Social Presence</span>
                <div className="flex items-center gap-2 mt-1">
                  <a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                  <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href={profile.socials.leetcode} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-amber-400 transition-colors">
                    <LeetCodeIcon className="w-4 h-4" />
                  </a>
                  <a href={profile.socials.gfg} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    <GFGIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
