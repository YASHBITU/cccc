
import React from 'react';
import { 
  FileText, 
  Linkedin, 
  Target, 
  Send, 
  Calendar, 
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  TrendingUp
} from 'lucide-react';

export const COLORS = {
  NAVY: '#0B1C2D',
  ROYAL: '#1F4ED8',
  GOLD: '#F5B700',
  BG: '#F7F9FC',
};

export const SERVICES_DATA = [
  {
    id: 'linkedin',
    title: 'LinkedIn Optimization',
    description: 'Transform your profile into a client-attracting machine. We rewrite your headline, about section, and experience.',
    icon: <Linkedin className="w-8 h-8 text-brand-royal" />,
    benefit: '3x more profile views from HRs and Recruiters.'
  },
  {
    id: 'resume',
    title: 'Resume Building',
    description: 'ATS-friendly resumes that bypass the bots and land on the desks of hiring managers.',
    icon: <FileText className="w-8 h-8 text-brand-royal" />,
    benefit: 'Higher shortlisting rates for top-tier companies.'
  },
  {
    id: 'strategy',
    title: 'Job Hunt Strategy',
    description: 'Stop using "Easy Apply". Learn the exact hidden job market tactics that get responses.',
    icon: <Target className="w-8 h-8 text-brand-royal" />,
    benefit: 'Direct access to decision-makers without competing with thousands.'
  },
  {
    id: 'outreach',
    title: 'HR Outreach Tools',
    description: 'Ready-to-use scripts and templates for cold messaging and follow-ups that actually get replies.',
    icon: <Send className="w-8 h-8 text-brand-royal" />,
    benefit: 'Professional networking that results in interviews.'
  },
  {
    id: 'scheduling',
    title: 'Interview Scheduling',
    description: 'We help you manage calls and coordinate timings to ensure you never miss an opportunity.',
    icon: <Calendar className="w-8 h-8 text-brand-royal" />,
    benefit: 'Organized and stress-free application process.'
  },
  {
    id: 'guidance',
    title: '1-on-1 Guidance',
    description: 'Direct mentorship from experts who have been through the process and know the secrets.',
    icon: <MessageCircle className="w-8 h-8 text-brand-royal" />,
    benefit: 'Personalized feedback and confidence boost.'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Arjun Sharma",
    role: "Software Engineer @ TechCorp",
    image: "https://picsum.photos/200/200?random=1",
    quote: "I was applying for 3 months with zero calls. Career Craft changed everything. I got 3 interview calls in my first week!",
    before: "0 Calls / 3 Months",
    after: "4 Offers / 15 Days"
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Marketing Associate",
    image: "https://picsum.photos/200/200?random=2",
    quote: "The LinkedIn strategy is pure gold. My profile views shot up, and recruiters started reaching out to me first.",
    before: "Invisible Profile",
    after: "5+ Recruiter DMs/Week"
  }
];

export const FAQ_DATA = [
  {
    question: "How do you guarantee interview calls?",
    answer: "Our strategy focuses on optimized LinkedIn profiles and personalized HR outreach rather than blind applications. This proven method bypasses ATS filters and puts you directly in touch with decision-makers."
  },
  {
    question: "What if I don't get a call in 15 days?",
    answer: "We offer a 100% refund guarantee. If you follow our strategy and don't receive at least one interview call within 15 days, we'll refund your entire payment, no questions asked."
  },
  {
    question: "Is this suitable for freshers?",
    answer: "Absolutely! 80% of our students are freshers or early-career professionals. We tailor the resume and strategy to highlight your skills and potential even without years of experience."
  }
];
