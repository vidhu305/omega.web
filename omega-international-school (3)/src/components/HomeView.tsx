import React from 'react';
import { Announcement, CalendarEvent } from '../types';
import { ShieldAlert, Calendar, ArrowRight, BookOpen, Award, Users, Star, Brain } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  announcements: Announcement[];
  events: CalendarEvent[];
  onNavigate: (tab: string) => void;
}

export default function HomeView({ announcements, events, onNavigate }: HomeViewProps) {
  // Pull urgent announcements first
  const urgentAnnouncements = announcements.filter(a => a.category === 'urgent');
  const recentAnnouncements = announcements.filter(a => a.category !== 'urgent');

  // Preview next 2 upcoming calendar events
  const upcomingEvents = [...events]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-12 pb-16">
      
      {/* Urgent Announcement Banner Ticker */}
      {urgentAnnouncements.length > 0 && (
        <div className="bg-red-50 border-y border-red-200">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center space-x-3">
                <span className="inline-flex items-center space-x-1 rounded bg-red-600 px-2.5 py-1 text-xs font-bold text-white uppercase animate-pulse">
                  <ShieldAlert className="h-3 w-3 inline" />
                  <span>Urgent Announcement</span>
                </span>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-red-950">
                    {urgentAnnouncements[0].title}
                  </h4>
                  <p className="text-xs text-red-800 mt-0.5">
                    {urgentAnnouncements[0].content}
                  </p>
                </div>
              </div>
              <span className="text-[10px] text-red-650 font-mono font-medium whitespace-nowrap self-end sm:self-center">
                Released: {urgentAnnouncements[0].date}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Hero Showcase with Premium Styling */}
      <section className="relative overflow-hidden bg-slate-900 py-20 text-white sm:py-28">
        {/* Abstract design elements */}
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#dfb15b] to-[#1e1b4b] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center space-x-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-semibold tracking-wide text-amber-400">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                <span>Enrolling for the Academic Term 2026/2027</span>
              </span>
              
              <h1 className="font-serif text-4xl font-extrabold tracking-tight sm:text-6xl text-white">
                Nurturing Global Minds, <br />
                <span className="text-amber-400">Inspiring True Excellence.</span>
              </h1>
              
              <p className="text-base sm:text-lg font-light text-slate-350 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Welcome to Omega International, an elite educational institution dedicated to rigorous academic pursuits, collaborative sports achievement, and artistic cultivation on a global stage.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <button
                  id="hero-portal-btn"
                  onClick={() => onNavigate('portal')}
                  className="rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-300"
                >
                  Access Student Portal
                </button>
                <button
                  id="hero-about-btn"
                  onClick={() => onNavigate('about')}
                  className="rounded-lg border border-slate-750 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
                >
                  Explore Our Philosophy
                </button>
              </div>
            </div>

            {/* School Crest Graphic / Highlight Box */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-8 backdrop-blur-md w-full max-w-sm"
              >
                <div className="absolute top-0 right-0 p-3 text-amber-400/10">
                  <BookOpen className="h-40 w-40 transform translate-x-10 -translate-y-10" />
                </div>
                
                <h3 className="font-serif text-lg font-semibold text-amber-400 mb-4 border-b border-white/15 pb-2">
                  At A Glance
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-400/10 text-amber-400 font-bold">IB</div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">International Baccalaureate</h4>
                      <p className="text-xs text-slate-400">Dual program offering global accreditation</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-400/10 text-amber-400 font-bold">12</div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">12:1 Student-Teacher Ratio</h4>
                      <p className="text-xs text-slate-400">Personalized core academic mentorship</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-400/10 text-amber-400 font-bold">98</div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">98% University Admissions</h4>
                      <p className="text-xs text-slate-400">Enrolling at elite global universities</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE PILLARS SECTIONS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 max-w-xl mx-auto mb-10">
          <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
            Why Choose Omega International?
          </h2>
          <p className="text-sm text-slate-500 font-light">
            Our pillars form the foundation of our institution, ensuring a structured approach to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-xs relative overflow-hidden group hover:border-amber-300 transition-all duration-300">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <Brain className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Academic Rigor</h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              Our curriculum blends specialized science, modern linguistics, and advanced mathematics, empowering analytical minds to excel.
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-xs relative overflow-hidden group hover:border-amber-300 transition-all duration-300">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Athletic & Arts Cultivation</h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              From our state-of-the-art sports complex to classical symphony orchestra, we champion physical tenacity and dramatic arts expression.
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-xs relative overflow-hidden group hover:border-amber-300 transition-all duration-300">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Global Leadership</h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              Fostering citizenship through model united nations, community service outreach, and foreign study exchange opportunities.
            </p>
          </div>

        </div>
      </section>

      {/* ANNOUNCEMENTS & EVENTS DOUBLE COLUMN */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Core Announcements Block */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-serif text-xl font-bold text-slate-900">
              Campus Announcements
            </h2>
            <span className="text-xs text-slate-400 font-medium font-mono">Latest Updates</span>
          </div>

          <div className="space-y-4">
            {recentAnnouncements.length === 0 ? (
              <p className="text-sm text-slate-500 italic">No non-urgent announcements posted at this time.</p>
            ) : (
              recentAnnouncements.map((item) => (
                <div 
                  key={item.id} 
                  className="rounded-lg border border-slate-50 bg-slate-50/50 p-5 transition hover:border-slate-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold leading-relaxed uppercase tracking-wider ${
                      item.category === 'academic' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {item.category}
                    </span>
                    <span className="text-xs font-mono font-medium text-slate-400">{item.date}</span>
                  </div>
                  <h4 className="font-semibold text-slate-950 text-base">{item.title}</h4>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.content}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upcoming Events Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-serif text-xl font-bold text-slate-900">
              Upcoming Events
            </h2>
            <button 
              id="goto-events-btn"
              onClick={() => onNavigate('calendar')} 
              className="group inline-flex items-center space-x-1 text-xs font-semibold text-amber-600 hover:text-amber-800 transition"
            >
              <span>View Full Calendar</span>
              <ArrowRight className="h-3 w-3 transition transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="space-y-4">
            {upcomingEvents.length === 0 ? (
              <p className="text-sm text-slate-500 italic">No events scheduled currently.</p>
            ) : (
              upcomingEvents.map((ev) => (
                <div 
                  key={ev.id} 
                  className="flex space-x-4 rounded-lg bg-white border border-slate-100 p-4 shadow-2xs hover:border-amber-200 transition"
                >
                  {/* Calendar Icon Widget */}
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-amber-50 border border-amber-100 text-amber-700">
                    <Calendar className="h-5 w-5" />
                    <span className="font-mono text-[9px] font-bold mt-1 uppercase">
                      {new Date(ev.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-amber-650 block mb-0.5">
                      {ev.category} Event
                    </span>
                    <h4 className="font-semibold text-slate-950 text-sm truncate">{ev.title}</h4>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{ev.time} | {ev.location}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Core Quote Box */}
          <div className="rounded-xl bg-amber-50 border border-amber-100 p-5 font-serif text-slate-800 relative z-10 overflow-hidden">
            <Star className="absolute top-2 right-2 h-14 w-14 text-amber-200/50 -z-10" />
            <p className="font-italic text-sm italic leading-relaxed">
              "Education is the passport to the future, for tomorrow belongs to those who prepare for it today."
            </p>
            <p className="text-xs text-right font-medium mt-3 uppercase tracking-wider text-amber-750">
              — Academic Advisory Panel
            </p>
          </div>
        </div>

      </section>

    </div>
  );
}
