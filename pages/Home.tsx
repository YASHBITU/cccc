
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  ShieldCheck, 
  Zap, 
  Clock, 
  ChevronRight,
  Star,
  Quote,
  Rocket
} from 'lucide-react';
import { SERVICES_DATA, TESTIMONIALS } from '../constants';
import FAQAccordion from '../components/FAQAccordion';

const Home: React.FC = () => {
  return (
    <div className="pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-brand-navy text-white py-20 px-4">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-royal rounded-full filter blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-gold rounded-full filter blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center bg-brand-royal/20 border border-brand-royal/30 px-4 py-2 rounded-full text-brand-gold font-semibold text-sm mb-6 animate-pulse">
              <Zap size={16} className="mr-2" />
              India's #1 Job Hunt Consultancy for Freshers
            </div>
            <h1 className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl leading-tight mb-8">
              Not Getting <span className="text-brand-gold">Interview Calls?</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              We GUARANTEE Interview Calls in 15 Days — Or Your Money Back. Proven LinkedIn Job Hunt Strategy with 1-on-1 Expert Guidance.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-brand-royal hover:bg-blue-600 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all shadow-xl hover:shadow-brand-royal/20 flex items-center justify-center">
                Get Interview Calls Now <ArrowRight size={20} className="ml-2" />
              </a>
              <Link to="/contact" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all backdrop-blur-sm">
                Book Free Strategy Call
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div className="flex items-center space-x-3 justify-center lg:justify-start">
                <Users className="text-brand-gold" size={24} />
                <span className="text-sm text-gray-300 font-medium">150+ Students Helped</span>
              </div>
              <div className="flex items-center space-x-3 justify-center lg:justify-start">
                <ShieldCheck className="text-brand-gold" size={24} />
                <span className="text-sm text-gray-300 font-medium">100% Refund Policy</span>
              </div>
              <div className="flex items-center space-x-3 justify-center lg:justify-start">
                <CheckCircle2 className="text-brand-gold" size={24} />
                <span className="text-sm text-gray-300 font-medium">1-on-1 Expert Support</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative z-10 bg-white p-2 rounded-3xl shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=700" 
                alt="Confident Professional" 
                className="rounded-2xl object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-gold p-6 rounded-2xl shadow-xl animate-bounce-slow">
                <div className="flex items-center space-x-3">
                  <div className="bg-brand-navy p-2 rounded-lg">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-brand-navy text-[10px] font-bold uppercase tracking-wider">Results In</p>
                    <p className="text-brand-navy text-xl font-extrabold leading-none">15 Days</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                 <div className="flex items-center space-x-2 mb-2">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#F5B700" className="text-brand-gold" />)}
                 </div>
                 <p className="text-brand-navy font-bold text-sm">"Got 3 calls in 1 week!"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-brand-navy font-heading font-extrabold text-3xl md:text-5xl mb-6">
              Struggling with the "Easy Apply" Black Hole?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              You're not alone. Thousands of freshers waste months applying on job portals with zero replies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Blind Applying", 
                desc: "Sending 50+ applications daily on LinkedIn/Indeed with zero responses.",
                icon: <Zap className="text-red-500" />
              },
              { 
                title: "Ghosting by HRs", 
                desc: "No replies, no feedback. Just endless waiting and rising frustration.",
                icon: <Clock className="text-red-500" />
              },
              { 
                title: "Low Confidence", 
                desc: "Beginning to doubt your own skills because 'nobody is hiring'.",
                icon: <ShieldCheck className="text-red-500" />
              }
            ].map((p, idx) => (
              <div key={idx} className="bg-brand-bg p-8 rounded-2xl border border-gray-100 hover:border-red-100 transition-all hover:shadow-lg">
                <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-6">
                  {p.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{p.title}</h3>
                <p className="text-gray-600">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-24 bg-brand-navy text-white px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl mb-6">The CCC Transformation</h2>
            <p className="text-xl text-gray-400">How we turn "Applications" into "Interviews".</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 w-full bg-white/5 p-8 rounded-2xl border border-white/10 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <ArrowRight size={100} className="rotate-45" />
               </div>
               <h4 className="text-red-400 font-bold uppercase tracking-wider text-sm mb-6">BEFORE CCC</h4>
               <ul className="space-y-4">
                 {["Generic Resume", "Passive Application", "Zero Networking", "Frustration"].map((item, i) => (
                   <li key={i} className="flex items-center text-gray-300">
                     <span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
            
            <div className="bg-brand-gold p-4 rounded-full shadow-lg">
              <ArrowRight className="text-brand-navy" size={32} />
            </div>

            <div className="flex-1 w-full bg-brand-royal p-8 rounded-2xl shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-20">
                  <Rocket size={100} />
               </div>
               <h4 className="text-brand-gold font-bold uppercase tracking-wider text-sm mb-6">AFTER CCC</h4>
               <ul className="space-y-4">
                 {["ATS-Optimized Resume", "Targeted HR Outreach", "Recruiter Magnet Profile", "Confidence & Offers"].map((item, i) => (
                   <li key={i} className="flex items-center text-white font-semibold">
                     <CheckCircle2 size={18} className="text-brand-gold mr-3" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-24 bg-brand-bg px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
               <h2 className="text-brand-navy font-heading font-extrabold text-3xl md:text-5xl mb-6">A Complete Ecosystem for Job Hunt Success</h2>
               <p className="text-xl text-gray-600">We don't just fix your resume; we build your personal brand and hunt jobs with you.</p>
            </div>
            <Link to="/services" className="text-brand-royal font-bold flex items-center hover:translate-x-1 transition-transform group">
              View All Services <ChevronRight size={20} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.slice(0, 6).map((service) => (
              <div key={service.id} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                <div className="mb-8 p-4 bg-brand-royal/5 rounded-2xl w-fit group-hover:bg-brand-royal transition-colors">
                  {React.cloneElement(service.icon as React.ReactElement, { 
                    className: "w-8 h-8 text-brand-royal group-hover:text-white transition-colors" 
                  })}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <div className="pt-6 border-t border-gray-50 flex items-center text-brand-royal font-semibold text-sm">
                  <CheckCircle2 size={16} className="mr-2" /> {service.benefit}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-brand-navy font-heading font-extrabold text-3xl md:text-5xl mb-6">Real Results. Real People.</h2>
            <p className="text-xl text-gray-600">See how students went from zero calls to multiple offers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-brand-bg p-12 rounded-3xl border border-gray-100 relative">
                <Quote size={48} className="absolute top-10 right-10 text-gray-200" />
                <div className="flex items-center space-x-6 mb-8">
                  <img src={t.image} alt={t.name} className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover" />
                  <div>
                    <h4 className="text-xl font-bold">{t.name}</h4>
                    <p className="text-brand-royal font-medium">{t.role}</p>
                  </div>
                </div>
                <p className="text-lg italic text-gray-700 mb-8 leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-inner">
                  <div className="text-center px-4">
                    <p className="text-[10px] uppercase text-gray-400 font-bold">Before</p>
                    <p className="text-red-500 font-extrabold">{t.before}</p>
                  </div>
                  <div className="h-10 w-[1px] bg-gray-100"></div>
                  <div className="text-center px-4">
                    <p className="text-[10px] uppercase text-gray-400 font-bold">After</p>
                    <p className="text-green-600 font-extrabold">{t.after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-brand-bg px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-brand-navy font-heading font-extrabold text-3xl md:text-5xl mb-6">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Everything you need to know about our guarantee and process.</p>
          </div>
          <FAQAccordion />
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-24 bg-brand-navy relative overflow-hidden px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-brand-royal to-blue-900 rounded-[3rem] p-12 md:p-20 text-center relative z-10 shadow-3xl">
          <div className="w-24 h-24 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-brand-gold/20">
             <ShieldCheck size={48} className="text-brand-navy" />
          </div>
          <h2 className="font-heading font-extrabold text-4xl md:text-6xl text-white mb-8">
            100% Money-Back Guarantee
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
            If you don't receive at least <span className="text-brand-gold font-bold underline decoration-brand-gold underline-offset-8">ONE Interview Call in 15 Days</span> using our strategy, we will refund every single rupee. No questions asked.
          </p>
          <div className="inline-block bg-white text-brand-navy px-8 py-3 rounded-full font-bold text-sm tracking-wide shadow-xl">
             ✓ NO RISK FOR YOU
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brand-gold px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-brand-navy font-heading font-extrabold text-4xl md:text-6xl mb-8">
            Stop Waiting. Start Getting Calls.
          </h2>
          <p className="text-xl md:text-2xl text-brand-navy/80 mb-12 font-medium">
            Join 150+ successful students today and take control of your career.
          </p>
          <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="bg-brand-navy hover:bg-brand-navy/90 text-white font-bold text-xl px-12 py-6 rounded-2xl shadow-2xl transition-all transform hover:scale-105 inline-flex items-center group">
            Start Your Job Hunt Today <Rocket className="ml-3 group-hover:animate-bounce" size={24} />
          </a>
          <p className="mt-8 text-sm text-brand-navy/60 font-bold uppercase tracking-widest">Limited Slots Available for March 2024</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
