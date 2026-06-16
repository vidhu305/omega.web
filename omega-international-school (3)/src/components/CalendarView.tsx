import React, { useState } from 'react';
import { CalendarEvent } from '../types';
import { Calendar, Clock, MapPin, Tag, ChevronRight, Info } from 'lucide-react';

interface CalendarViewProps {
  events: CalendarEvent[];
}

export default function CalendarView({ events }: CalendarViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CalendarEvent['category']>('All');

  const categories: ('All' | CalendarEvent['category'])[] = [
    'All',
    'academic',
    'sports',
    'arts',
    'holiday'
  ];

  // Sort events chronologically sorted
  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const filteredEvents = sortedEvents.filter(ev => {
    return selectedCategory === 'All' || ev.category === selectedCategory;
  });

  return (
    <div className="space-y-10 pb-16">
      
      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-100 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500">CAMPUS CHRONICLER</span>
            <h1 className="font-serif text-3xl font-extrabold text-slate-900 sm:text-4xl mt-1">
              Events & Academic Holidays Calendar
            </h1>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed font-light">
              Keep track of final-term exams, parent-teacher assembly hours, sports championships, and musical arts showcases.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Filter Toggles */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`cat-filter-${cat}`}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition duration-155 ${
                  selectedCategory === cat
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : 'bg-white text-slate-650 border border-slate-200 hover:bg-slate-55'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <span className="text-xs font-mono font-medium text-slate-400 hidden sm:inline">
            Current Academic Session: 2026
          </span>
        </div>
      </section>

      {/* Main events timelines checklist */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 border rounded-xl bg-slate-50/50 space-y-3">
            <Calendar className="h-10 w-10 text-slate-400 mx-auto" />
            <h3 className="font-semibold text-slate-950 text-base">No Slated Events</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              There are currently no upcoming events listed under the "{selectedCategory}" category filter.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredEvents.map((ev) => {
              const eventDateObj = new Date(ev.date + 'T00:00:00'); // enforce absolute midnight timezone offsets
              const parsedDayNumber = eventDateObj.getDate();
              const parsedDayName = eventDateObj.toLocaleDateString('en-US', { weekday: 'short' });
              const parsedMonthName = eventDateObj.toLocaleDateString('en-US', { month: 'short' });

              return (
                <div 
                  key={ev.id}
                  className="group flex flex-col md:flex-row gap-5 items-start bg-white border border-slate-100 rounded-xl p-5 hover:border-amber-300 transition hover:shadow-xs"
                >
                  
                  {/* Calendar Widget Column block */}
                  <div className="flex flex-row md:flex-col items-center justify-center rounded-xl bg-slate-900 text-white w-full md:w-20 py-3 px-4 md:px-0 text-center shrink-0 shadow-sm border border-slate-800">
                    <span className="font-sans text-xs uppercase tracking-widest text-slate-400 font-bold md:block">
                      {parsedMonthName}
                    </span>
                    <span className="font-serif text-3xl font-extrabold text-amber-400 leading-tight block md:my-1 pl-2 md:pl-0">
                      {parsedDayNumber}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-medium pl-2 md:pl-0 block md:inline">
                      {parsedDayName}
                    </span>
                  </div>

                  {/* Details column */}
                  <div className="flex-1 space-y-2 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider leading-relaxed ${
                        ev.category === 'academic' ? 'bg-indigo-50 text-indigo-700 border border-indigo-150' :
                        ev.category === 'sports' ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' :
                        ev.category === 'arts' ? 'bg-rose-50 text-rose-700 border border-rose-150' :
                        'bg-amber-50 text-amber-700 border border-amber-150'
                      }`}>
                        {ev.category}
                      </span>
                      
                      <span className="text-[10px] text-slate-400 font-mono font-medium">Session code: EV-{ev.id}</span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-slate-950 group-hover:text-amber-700 transition">
                      {ev.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed font-light">
                      {ev.description}
                    </p>

                    {/* Metadata indicators */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2 border-t border-slate-50 mt-2 text-xs font-medium text-slate-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>{ev.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        <span>{ev.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="self-center hidden md:block">
                    <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-amber-500 transition transform group-hover:translate-x-1" />
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </section>

      {/* Advisory Calendar Note */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-dashed border-slate-200 p-5 bg-amber-50/30 flex items-start space-x-3 text-slate-600 text-xs">
          <Info className="h-4.5 w-4.5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 font-light leading-relaxed">
            <h5 className="font-semibold text-slate-900">Are scheduled dates subject to official adjustment?</h5>
            <p>
              Yes, physical exam timetables, sports fields allotment, and symphony dress rehearsals are subject to weather adjustments and governing board guidelines. Direct administrative alerts are automatically synced to registered parent email channels and listed under our secure Home portal desk.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
