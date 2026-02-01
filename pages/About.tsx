
import React from 'react';
import { Target, Users, Heart, Rocket } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl mb-8 text-brand-navy">Why We Exist</h1>
          <p className="text-2xl text-brand-royal font-medium italic">"To help every job-seeking student feel seen, supported, and successful."</p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-8 mb-20">
          <p>
            Career Craft Consultancy (CCC) was born out of a simple observation: the current job hunt system is broken for freshers. While big corporations and experienced professionals have all the tools, students are left with generic advice and "Easy Apply" buttons that lead nowhere.
          </p>
          <p>
            We realized that getting a job isn't just about talent; it's about strategy, personal branding, and knowing how to navigate the modern digital landscape.
          </p>
          <p>
            Our founder, a veteran recruiter with over 10 years of experience, saw thousands of brilliant resumes getting rejected by automated systems. CCC was created to be the bridge between talented freshers and their dream careers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-brand-bg p-10 rounded-3xl border border-gray-100">
             <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                <Target className="text-brand-royal" />
             </div>
             <h3 className="text-xl font-bold mb-4">Our Mission</h3>
             <p className="text-gray-600">To democratize professional job hunting strategies for every student in India.</p>
          </div>
          <div className="bg-brand-bg p-10 rounded-3xl border border-gray-100">
             <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                <Heart className="text-brand-royal" />
             </div>
             <h3 className="text-xl font-bold mb-4">Our Value</h3>
             <p className="text-gray-600">Empathy-driven mentorship. We treat your career search as if it were our own.</p>
          </div>
        </div>

        <div className="bg-brand-navy text-white rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-12">
           <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-6">The CCC Advantage</h2>
              <ul className="space-y-4 inline-block text-left">
                 <li className="flex items-center"><Users size={20} className="text-brand-gold mr-3" /> 1-on-1 Guidance</li>
                 <li className="flex items-center"><Target size={20} className="text-brand-gold mr-3" /> Result-Driven Approach</li>
                 <li className="flex items-center"><Rocket size={20} className="text-brand-gold mr-3" /> 150+ Students Helped</li>
              </ul>
           </div>
           <div className="flex-1 w-full max-w-sm aspect-square bg-white/5 rounded-full border border-white/10 flex items-center justify-center relative">
              <div className="absolute inset-4 bg-brand-gold/10 rounded-full blur-2xl"></div>
              <Rocket size={100} className="text-brand-gold relative z-10 animate-pulse" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default About;
