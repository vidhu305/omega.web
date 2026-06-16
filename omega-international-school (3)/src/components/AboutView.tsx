import React from 'react';
import { Award, Compass, Heart, Shield, BookOpen, Clock, Play } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutView() {
  const coreValues = [
    {
      icon: <Compass className="h-6 w-6 text-indigo-600" />,
      title: 'Global Vision',
      description: 'Preparing students to be resilient global citizens through diverse perspectives.'
    },
    {
      icon: <Heart className="h-6 w-6 text-rose-600" />,
      title: 'Ethical Integrity',
      description: 'Championing honor, personal responsibility, and ethical decision-making.'
    },
    {
      icon: <Award className="h-6 w-6 text-amber-600" />,
      title: 'Academic Nobility',
      description: 'Seeking advanced knowledge with humble dedication and a commitment to accuracy.'
    },
    {
      icon: <Shield className="h-6 w-6 text-emerald-600" />,
      title: 'Inclusive Support',
      description: 'Nurturing safety, mutual respect, and collaborative academic opportunities.'
    }
  ];

  const coreHistory = [
    { year: '1998', event: 'Omega School of Commerce is founded under Metropolitan Academic charters with 45 pupils.' },
    { year: '2005', event: 'Acquired state accreditation for secondary schooling, expanding the campus with modern science complexes.' },
    { year: '2012', event: 'Officially rebranded to Omega International School after securing IB (International Baccalaureate) certification.' },
    { year: '2020', event: 'Unveiled the Advanced Robotic Engineering Laboratories and fully digitized student grade tracking databases.' },
    { year: '2026', event: 'Celebrating over 28 years of elite educational impact and record-high enrollment.' }
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Banner Area */}
      <section className="bg-slate-50 border-b border-slate-100 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500">WHO WE ARE</span>
            <h1 className="font-serif text-3xl font-extrabold text-slate-900 sm:text-5xl mt-2">
              Our Vision, Philosophy & Academic Journey
            </h1>
            <p className="text-base text-slate-600 mt-4 leading-relaxed font-light">
              Since our inception in 1998, Omega International has been at the forefront of international learning, pairing comprehensive physical growth with rigorous cognitive training.
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Leadership & Editorial Panel */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        <div className="md:col-span-12 lg:col-span-5 flex justify-center">
          <div className="relative">
            {/* Background frame */}
            <div className="absolute inset-0 bg-slate-900 rounded-2xl transform translate-x-3 translate-y-3 z-0"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=600" 
              alt="Dr. Helen Vance in Principal Office" 
              referrerPolicy="no-referrer"
              className="relative z-10 rounded-2xl object-cover h-[350px] w-[350px] sm:h-[400px] sm:w-[400px] border-4 border-white shadow-lg"
            />
          </div>
        </div>

        <div className="md:col-span-12 lg:col-span-7 space-y-6">
          <span className="text-xs font-bold font-mono text-amber-600 uppercase tracking-wider">MESSAGE FROM THE PRINCIPAL</span>
          <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl leading-snug">
            "Fostering Critical Inquiry and Deep-Rooted Integrity inside Our Global Learners."
          </h2>
          
          <div className="space-y-4 text-slate-600 text-sm font-light leading-relaxed">
            <p>
              Dear Prospective Parents, Students, and Supporters,
            </p>
            <p>
              At Omega International, we believe that education is not merely a rote transmission of formulas or standard dates, but an active, joyous dialogue of intellectual discovery. We encourage our classrooms to challenge current assumptions, evaluate complex global challenges, and construct robust, logical arguments.
            </p>
            <p>
              Whether it is through high-level AP/IB laboratory modules, national sports championships, or independent art explorations, our multi-talented faculty members dedicate themselves to recognizing the unique spark inside every individual pupil.
            </p>
            <p>
              We look forward to collaborating with you on this magnificent educational adventure.
            </p>
          </div>

          <div className="pt-2">
            <h4 className="font-semibold text-slate-900 text-base">Dr. Helen Vance</h4>
            <p className="text-xs text-slate-500 font-mono">Principal & Academic Chair, Dr. Helen Vance (PhD, Oxon)</p>
          </div>
        </div>

      </section>

      {/* STATS DECORATION */}
      <section className="bg-slate-950 text-white rounded-xl mx-auto max-w-7xl px-8 py-10 shadow-lg academic-gradient">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <span className="block font-serif text-4xl sm:text-5xl font-bold text-amber-400">100%</span>
            <span className="text-xs text-slate-300 font-sans tracking-wide mt-1 block uppercase">College Placement</span>
          </div>
          <div>
            <span className="block font-serif text-4xl sm:text-5xl font-bold text-amber-400">22+</span>
            <span className="text-xs text-slate-300 font-sans tracking-wide mt-1 block uppercase">Advanced Placement Subjects</span>
          </div>
          <div>
            <span className="block font-serif text-4xl sm:text-5xl font-bold text-amber-400">550+</span>
            <span className="text-xs text-slate-300 font-sans tracking-wide mt-1 block uppercase">Active Students Enrolled</span>
          </div>
          <div>
            <span className="block font-serif text-4xl sm:text-5xl font-bold text-amber-400">140+</span>
            <span className="text-xs text-slate-300 font-sans tracking-wide mt-1 block uppercase">Published Research Projects</span>
          </div>
        </div>
      </section>

      {/* CORE INSTITUTIONAL VALUES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
            Our Core Values
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-light">
            Guiding behavioral indices, moral standing, and social obligations inside our halls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val, idx) => (
            <div 
              key={idx} 
              className="rounded-lg border border-slate-100 bg-white p-6 shadow-xs text-center space-y-3 transition hover:shadow-md"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50">
                {val.icon}
              </div>
              <h3 className="font-semibold text-slate-950 text-base">{val.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HISTORIC TIMESHEET CHRONOLOGY */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
            Our Historical Chronology
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-light">
            Charting continuous structural and regulatory development since the initial classes.
          </p>
        </div>

        <div className="relative border-l border-slate-200 ml-4 py-2 space-y-8">
          {coreHistory.map((hist, i) => (
            <div key={i} className="relative pl-8">
              {/* Chronology Dot */}
              <div className="absolute -left-1.5 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-amber-500 ring-4 ring-amber-100"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-serif text-lg font-bold text-amber-600 block sm:inline-block">
                  {hist.year}
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed font-light">
                {hist.event}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
