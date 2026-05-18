import { motion } from 'motion/react';
import { Phone, MessageCircle, MapPin, GraduationCap, Users, BookOpen, Trophy, Clock, CheckCircle, FileText, ChevronDown, ChevronUp, Star, PhoneCall } from 'lucide-react';
import { useState } from 'react';

// --- Components ---

const Navbar = () => (
  <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div className="flex items-center gap-2">
        <GraduationCap className="text-blue-700 w-8 h-8" />
        <span className="text-xl font-bold tracking-tight text-slate-900">BrightPath <span className="text-blue-700">Classes</span></span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
        <a href="#courses" className="hover:text-blue-700 transition-colors">Courses</a>
        <a href="#results" className="hover:text-blue-700 transition-colors">Results</a>
        <a href="#batches" className="hover:text-blue-700 transition-colors">Batches</a>
        <a href="#contact" className="hover:text-blue-700 transition-colors">Contact</a>
      </div>
      <div className="flex items-center gap-4">
        <a 
          href="tel:+919876543210" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hidden sm:flex items-center gap-2 text-blue-700 font-semibold text-sm"
        >
          <Phone className="w-4 h-4" />
          <span>+91 98765 43210</span>
        </a>
        <a 
          href="https://wa.me/919876543210" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-green-600 text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-green-700 transition-all shadow-lg shadow-green-200"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Enquire</span>
        </a>
      </div>
    </div>
  </nav>
);

const WhatsAppFloating = () => (
  <a 
    href="https://wa.me/919876543210" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-[60] bg-green-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group flex items-center gap-2"
  >
    <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold pl-2">
      Chat for Admission
    </span>
    <MessageCircle className="w-7 h-7" />
  </a>
);

const Footer = () => (
  <footer className="bg-slate-900 border-t border-white/5 py-12 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <GraduationCap className="text-blue-500 w-6 h-6" />
        <span className="text-lg font-bold text-white">BrightPath <span className="text-blue-500">Classes</span></span>
      </div>
      <div className="text-slate-500 text-sm text-center">
        © 2026 BrightPath Classes. All rights reserved.<br />
        Designed for academic excellence in Surat.
      </div>
      <div className="flex gap-6 text-slate-400">
        <a href="#" className="hover:text-white transition-colors">Privacy</a>
        <a href="#" className="hover:text-white transition-colors">Terms</a>
        <a href="#" className="hover:text-white transition-colors">Career</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      
      <main className="bento-container pt-8 pb-24">
        {/* Hero Section - Main Feature */}
        <section className="bento-card md:col-span-8 md:row-span-4 bg-blue-50 border-blue-100 lg:p-12 relative overflow-hidden">
          <div className="relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs font-bold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                </span>
                Admissions Open for 2026-27
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Result-Focused Coaching for <span className="text-blue-700">Classes 8 to 12</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                Expert guidance in Surat for Board Exams, Science, Commerce, and Foundation (JEE/NEET).
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://wa.me/919876543210" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-200"
                >
                  Book Free Demo Class
                </a>
              </div>
            </motion.div>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-20 pointer-events-none hidden lg:block">
             <img 
              src="/src/assets/images/hero_coaching_class_1778995612872.png" 
              alt="Coaching background" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* Why Choose Us - Important Information */}
        <section className="bento-card md:col-span-4 md:row-span-4 bg-slate-900 text-white border-none lg:p-10">
          <h2 className="text-2xl font-bold mb-6">Why Trust Us?</h2>
          <div className="space-y-6">
            {[
              { title: 'Small Batches', desc: 'Max 20 students' },
              { title: 'Expert Faculty', desc: '15+ years exp' },
              { title: 'Weekly Tests', desc: 'Doubt solving' },
              { title: 'Parent Updates', desc: 'SMS/WhatsApp' }
            ].map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="bg-white/10 p-2 rounded-lg text-blue-400 h-fit">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="text-xs text-slate-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto pt-8 border-t border-white/10 flex items-center gap-4">
             <div className="flex text-yellow-400">
               {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
             </div>
             <span className="text-sm font-bold">4.9/5 Trust Score</span>
          </div>
        </section>

        {/* Courses - Service Listing */}
        <section id="courses" className="md:col-span-12 py-8">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             {[
               { title: 'Class 8-10 Foundation', icon: BookOpen, color: 'bg-blue-50 text-blue-700' },
               { title: 'Science (11th-12th)', icon: GraduationCap, color: 'bg-emerald-50 text-emerald-700' },
               { title: 'Commerce (11th-12th)', icon: Users, color: 'bg-purple-50 text-purple-700' },
               { title: 'Board Exam Support', icon: Trophy, color: 'bg-orange-50 text-orange-700' },
             ].map((course, idx) => (
               <div key={idx} className="bento-card group hover:scale-[1.02]">
                 <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${course.color}`}>
                   <course.icon className="w-6 h-6" />
                 </div>
                 <h3 className="font-bold text-slate-900">{course.title}</h3>
                 <p className="text-xs text-slate-500 mt-2">Personalized learning paths for excellence.</p>
               </div>
             ))}
           </div>
        </section>

        {/* Results / Toppers */}
        <section id="results" className="bento-card md:col-span-7 bg-white">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Hall of Fame 2025</h2>
            <button className="text-blue-700 text-sm font-bold">View Gallery</button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: 'Smit Patel', score: '97.4%', class: 'Science' },
              { name: 'Riya Shah', score: '98.2%', class: 'Class 10' },
              { name: 'Aryan Mehta', score: '95.8%', class: 'Comm' },
            ].map((topper, i) => (
              <div key={i} className="text-center p-3 bg-slate-50 rounded-2xl flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-700 mb-2 overflow-hidden">
                   <img src="/src/assets/images/successful_student_topper_1778995629409.png" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <p className="text-xs font-bold truncate w-full">{topper.name}</p>
                <p className="text-[10px] text-blue-600 font-extrabold">{topper.score}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Batch Timing */}
        <section id="batches" className="bento-card md:col-span-5 bg-slate-100">
          <h2 className="text-xl font-bold mb-4">Batch Slots</h2>
          <div className="space-y-2">
            {[
              { t: '07:00 AM - 09:30 AM', n: 'Early Bird (11-12)' },
              { t: '04:00 PM - 06:30 PM', n: 'Evening (8-10)' },
              { t: '06:30 PM - 08:30 PM', n: 'Late Evening (11-12)' }
            ].map((b, i) => (
              <div key={i} className="bg-white p-3 rounded-xl flex justify-between items-center text-xs">
                <span className="font-bold">{b.n}</span>
                <span className="text-slate-500 font-medium">{b.t}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Important Downloads */}
        <section className="bento-card md:col-span-4 bg-white">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-red-500" />
            Downloads
          </h2>
          <div className="space-y-3">
            {['Admission Form', 'Curriculum', 'Timetable'].map((f, i) => (
              <div key={i} className="p-3 border border-dashed border-slate-200 rounded-xl flex justify-between items-center group cursor-pointer hover:bg-slate-50">
                <span className="text-sm font-medium">{f}</span>
                <ChevronDown className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
              </div>
            ))}
          </div>
        </section>

        {/* FAQ - Quick Section */}
        <section className="bento-card md:col-span-8 bg-white">
          <h2 className="text-lg font-bold mb-6">Common Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { q: 'Demo classes available?', a: 'Yes, 2-day free trial sessions.' },
              { q: 'What is the batch size?', a: 'Strictly max 20 per batch.' }
            ].map((faq, i) => (
              <div key={i}>
                <h3 className="font-bold text-sm mb-1">{faq.q}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Map */}
        <section id="contact" className="bento-card md:col-span-12 lg:grid-cols-2 lg:flex-row gap-8 bg-blue-700 text-white border-none lg:p-12">
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold mb-6 italic">Admission Desk</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="text-blue-300" />
                <p className="text-sm opacity-90">Crystal Plaza, Adajan Road, Surat.</p>
              </div>
              <div className="flex gap-4">
                <Phone className="text-blue-300" />
                <p className="text-sm opacity-90">+91 98765 43210</p>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href="https://wa.me/919876543210" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 min-w-[140px] bg-green-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 shadow-lg shadow-green-900/20 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
                <a 
                  href="tel:+919876543210" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 min-w-[140px] bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-800 shadow-lg shadow-blue-900/20 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 h-48 lg:h-auto bg-white/10 rounded-2xl flex flex-col items-center justify-center text-center p-8 mt-6 lg:mt-0">
             <MapPin className="w-10 h-10 mb-4 opacity-50 text-blue-200" />
             <p className="text-lg font-bold">Crystal Plaza, Surat</p>
             <p className="text-xs opacity-60">Opposite Star Bazaar, Adajan</p>
             <a 
               href="https://www.google.com/maps/dir/?api=1&destination=Crystal+Plaza+Adajan+Surat" 
               target="_blank" 
               rel="noopener noreferrer"
               className="mt-6 bg-white text-blue-700 px-6 py-2 rounded-full font-bold text-xs"
             >
               Open in Maps
             </a>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
