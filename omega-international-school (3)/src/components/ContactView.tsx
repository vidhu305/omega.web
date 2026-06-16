import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Clock } from 'lucide-react';
import { ContactInquiry } from '../types';

interface ContactViewProps {
  onAddInquiry: (inq: Omit<ContactInquiry, 'id' | 'date'>) => void;
}

export default function ContactView({ onAddInquiry }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Parent',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setErrorMsg('All fields must be fully completed before submission.');
      return;
    }

    // Call state handler to append inquiry record locally
    onAddInquiry(formData);
    setSubmitted(true);

    // Reset Form fields
    setFormData({
      name: '',
      email: '',
      role: 'Parent',
      subject: '',
      message: ''
    });

    // Reset Success Alert after several seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-100 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500">GET IN TOUCH</span>
            <h1 className="font-serif text-3xl font-extrabold text-slate-900 sm:text-4xl mt-1">
              Contact Admissions & Campus Offices
            </h1>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed font-light">
              Do you have inquiries regarding student applications, transcript submissions, curriculum structures, or physical campus tours? Reach out to us.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid: Info Cards + Contact Form */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Direct contact info & particulars */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-serif text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
            Campus Information
          </h2>

          <div className="space-y-6">
            
            {/* Address */}
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-100 text-amber-900">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 text-sm">Physical Headquarters</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed font-light">
                  Metropolitan Science & Arts Campus <br />
                  7500 Academic Boulevard, Suite 100 <br />
                  Metropolis, NY 10023
                </p>
              </div>
            </div>

            {/* Telephone support */}
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-100 text-amber-900">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 text-sm">Registrar & Information Desk</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed font-light">
                  Admissions Office: +1 (555) 790-OMEGA <br />
                  Logistical Staff Coordinator: +1 (555) 790-2022
                </p>
              </div>
            </div>

            {/* Direct Mail desks */}
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-100 text-amber-900">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 text-sm">Administrative Emails</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed font-light">
                  Admissions: admissions@omega-international.edu <br />
                  General Secretariat: office@omega-international.edu
                </p>
              </div>
            </div>

            {/* Office Hours */}
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 border border-amber-100 text-amber-900">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 text-sm">Administrative Hours</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed font-light">
                  Monday – Friday: 07:30 AM – 04:30 PM <br />
                  Saturday (Exam Terms Only): 08:30 AM – 12:30 PM
                </p>
              </div>
            </div>

          </div>

          {/* Simple Clean Campus Map Vector Illustration */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 relative overflow-hidden flex flex-col items-center justify-center text-center space-y-2 h-44">
            <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">
              <MapPin className="h-5 w-5 animate-bounce" />
            </div>
            <h5 className="font-semibold text-slate-900 text-xs">Acreage & Campus Mapping</h5>
            <p className="text-[11px] text-slate-500 font-light max-w-xs">
              Located on the northern quadrant of Metropolitan Valley. Ample visitor parking is designated at Guardhouse Entry gate #2.
            </p>
          </div>

        </div>

        {/* Right Column: Contact interactive form */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-slate-100 bg-white p-6 md:p-8 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-slate-900 mb-2">
              Send Direct Inquiry
            </h2>
            <p className="text-xs text-slate-500 mb-6 font-light">
              Your inquiries will be directly logged into our administrative review workspace. Relevant course specialists or admissions desks will respond within 48 business hours.
            </p>

            {/* Submit Success Alert */}
            {submitted && (
              <div className="mb-6 rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-emerald-800 flex items-start space-x-3 text-sm">
                <CheckCircle className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                <div className="space-y-0.5">
                  <h5 className="font-semibold">Inquiry Lodged Safely!</h5>
                  <p className="text-xs text-emerald-600 font-light">
                    Thank you. We have saved your submission. Administrators can view, track, and manage this contact form in their portal workspace.
                  </p>
                </div>
              </div>
            )}

            {/* General form error messages */}
            {errorMsg && (
              <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-xs font-semibold text-red-800">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-750 uppercase tracking-wide mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    className="w-full rounded-lg border border-slate-200 py-2.5 px-3 text-sm outline-hidden focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                    required
                  />
                </div>

                {/* Email address */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-750 uppercase tracking-wide mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. j.doe@example.com"
                    className="w-full rounded-lg border border-slate-200 py-2.5 px-3 text-sm outline-hidden focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                    required
                  />
                </div>
              </div>

              {/* Role descriptor */}
              <div>
                <label className="block text-xs font-semibold text-slate-755 uppercase tracking-wide mb-1.5">
                  I am a...
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Parent', 'Student', 'Inquirer'].map((role) => (
                    <button
                      key={role}
                      type="button"
                      id={`role-btn-${role.toLowerCase()}`}
                      onClick={() => setFormData({ ...formData, role: role })}
                      className={`rounded-lg py-2 text-xs font-semibold text-center border capitalize transition ${
                        formData.role === role
                          ? 'bg-amber-50 border-amber-400 text-amber-900 font-bold'
                          : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-750 uppercase tracking-wide mb-1.5">
                  Inquiry Subject
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Requesting physical tuition schedules or syllabus guides"
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-3 text-sm outline-hidden focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-750 uppercase tracking-wide mb-1.5">
                  Detailed Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your inquiry with context details so our admissions panel can support you meticulously..."
                  className="w-full rounded-lg border border-slate-200 py-2.5 px-3 text-sm outline-hidden focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  required
                />
              </div>

              {/* Submit Trigger btn */}
              <button
                type="submit"
                id="contact-submit-btn"
                className="w-full rounded-lg bg-slate-900 py-3 text-sm font-semibold text-amber-400 hover:bg-slate-800 transition shadow-sm"
              >
                Send Inquiry to Registrar Offices
              </button>

            </form>
          </div>
        </div>

      </section>

    </div>
  );
}
