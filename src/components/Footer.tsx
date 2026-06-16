import React from 'react';
import { GraduationCap, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          
          {/* Logo & School Mission Core */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-amber-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold tracking-tight">OMEGA</span>
                <p className="text-[9px] tracking-widest text-slate-400 uppercase">International School</p>
              </div>
            </div>
            <p className="text-sm font-light leading-relaxed text-slate-400">
              Fostering intellectual excellence, cultural integrity, and creative innovation. Empowering world leadership since 1998.
            </p>
          </div>

          {/* Quick Nav Options */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider text-slate-100 uppercase mb-4">
              Academic Life
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => onNavigate('home')} 
                  id="foot-nav-home"
                  className="hover:text-amber-400 transition"
                >
                  Announcements & Campus News
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('directory')} 
                  id="foot-nav-dir"
                  className="hover:text-amber-400 transition"
                >
                  Faculty Directory
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('calendar')} 
                  id="foot-nav-cal"
                  className="hover:text-amber-400 transition"
                >
                  School Term Calendar
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('portal')} 
                  id="foot-nav-portal"
                  className="hover:text-amber-400 transition animate-pulse"
                >
                  Portal Administration & Student access
                </button>
              </li>
            </ul>
          </div>

          {/* Important Links / Accreditation */}
          <div>
            <h4 className="font-serif text-sm font-semibold tracking-wider text-slate-100 uppercase mb-4">
              Our School
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-400 transition">
                  About Our Values & Curriculum
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-400 transition">
                  Principal & Administration Bio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-amber-400 transition">
                  Admissions Office Desk
                </button>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                <span className="text-xs text-slate-400 font-medium">IB Certified Academy #401</span>
              </li>
            </ul>
          </div>

          {/* Direct Address/Contact Desk */}
          <div className="space-y-3.5">
            <h4 className="font-serif text-sm font-semibold tracking-wider text-slate-100 uppercase mb-1">
              Contact Desk
            </h4>
            <div className="flex items-start space-x-2 text-sm">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-400" />
              <span className="text-slate-350">7500 Academic Boulevard, Suite 100, Metropolis Campus</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="h-4 w-4 shrink-0 text-amber-400" />
              <span className="text-slate-350">+1 (555) 790-OMEGA</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Mail className="h-4 w-4 shrink-0 text-amber-400 text-amber-400" />
              <span className="text-slate-350">office@omega-international.edu</span>
            </div>
          </div>
          
        </div>

        {/* Lower copyright bar */}
        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            &copy; {currentYear} Omega International School. All academic and logistical portfolios reserved under local school administration councils.
          </p>
          <div className="flex space-x-4 text-xs text-slate-500">
            <button className="hover:text-slate-400">Privacy Policy</button>
            <span className="text-slate-700">|</span>
            <button className="hover:text-slate-400">Terms of Service</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
