import React, { useState } from 'react';
import { Faculty } from '../types';
import { Search, Mail, Filter, PhoneCall, HelpCircle } from 'lucide-react';

interface DirectoryViewProps {
  faculty: Faculty[];
}

export default function DirectoryView({ faculty }: DirectoryViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<'All' | Faculty['department']>('All');

  const departments: ('All' | Faculty['department'])[] = [
    'All',
    'Administration',
    'Sciences',
    'Humanities',
    'Mathematics',
    'Arts',
    'Languages'
  ];

  // Filtering Logic
  const filteredFaculty = faculty.filter(f => {
    const matchesSearch = 
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.bio.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDept = 
      selectedDepartment === 'All' || 
      f.department === selectedDepartment;

    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-10 pb-16">
      
      {/* Banner */}
      <section className="bg-slate-50 border-b border-slate-100 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500">PEOPLE & SCHOLARS</span>
            <h1 className="font-serif text-3xl font-extrabold text-slate-900 sm:text-4xl mt-1">
              Online Faculty & Administrative Directory
            </h1>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed font-light">
              Connect directly with our distinguished educators, course directors, and student advisory counselors.
            </p>
          </div>
        </div>
      </section>

      {/* Control Panel: Filters & Search bar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Input Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              id="faculty-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search faculty by name, bio, role..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-hidden focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
            />
          </div>

          {/* Department Quick Filters */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {departments.map((dept) => (
              <button
                key={dept}
                id={`dept-tab-${dept.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedDepartment(dept)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                  selectedDepartment === dept
                    ? 'bg-slate-900 text-amber-400 shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Grid Results display */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {filteredFaculty.length === 0 ? (
          <div className="text-center py-16 border rounded-xl bg-slate-50/50 space-y-3">
            <HelpCircle className="h-10 w-10 text-slate-400 mx-auto" />
            <h3 className="font-semibold text-slate-950 text-base">No Faculty Found</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              We couldn\'t find any faculty members matching "{searchTerm}" under department "{selectedDepartment}". Please try modifying your query.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedDepartment('All');
              }}
              className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-amber-400"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFaculty.map((f) => (
              <div 
                key={f.id} 
                className="group flex flex-col rounded-xl border border-slate-100 bg-white p-6 shadow-2xs hover:border-amber-300 transition-all duration-300 hover:shadow-xs"
              >
                {/* Horizontal Header: Image + Role */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className="relative shrink-0">
                    <img
                      src={f.image}
                      alt={f.name}
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-full object-cover border-2 border-slate-100"
                    />
                    <dt className="absolute bottom-0 right-0 h-4.5 w-4.5 rounded-full border-2 border-white bg-amber-400" title="Active Staff Member"></dt>
                  </div>
                  <div>
                    <h3 className="font-serif leading-tight text-slate-950 font-bold group-hover:text-amber-700 transition">
                      {f.name}
                    </h3>
                    <p className="text-xs font-semibold tracking-wide text-slate-550 uppercase mt-0.5">{f.role}</p>
                    <span className="inline-block rounded-md bg-slate-50 px-2 py-0.5 text-[10px] font-bold text-slate-500 uppercase mt-1">
                      {f.department}
                    </span>
                  </div>
                </div>

                {/* bio statement */}
                <p className="text-xs text-slate-600 mt-2 mb-6 leading-relaxed flex-1 italic font-light">
                  "{f.bio}"
                </p>

                {/* Footer Interaction elements */}
                <div className="border-t border-slate-50 pt-4 flex items-center justify-between mt-auto">
                  <a
                    href={`mailto:${f.email}`}
                    id={`faculty-email-${f.id}`}
                    className="inline-flex items-center space-x-1.5 text-xs text-slate-500 hover:text-amber-700 transition font-mono font-medium"
                  >
                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                    <span>{f.email}</span>
                  </a>
                  
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold">
                    Staff Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </section>

      {/* Directory FAQ Quick Note */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-slate-50 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-semibold text-slate-900 text-sm">Need school department administrative services?</h4>
            <p className="text-xs text-slate-500 font-light">
              For direct admissions tracking, transcript filings, or principal inquiries, reach out to the Metropolitan registrar's desk.
            </p>
          </div>
          <button 
            id="faq-contact-btn"
            onClick={() => {
              const contactBtn = document.getElementById('nav-contact');
              if (contactBtn) contactBtn.click();
            }}
            className="rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-amber-400 whitespace-nowrap hover:bg-slate-800"
          >
            Admissions Office Inquiry
          </button>
        </div>
      </section>

    </div>
  );
}
