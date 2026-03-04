/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Scale, 
  Shield, 
  Users, 
  Briefcase, 
  Gavel, 
  Home, 
  Building2, 
  HeartHandshake, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  Menu, 
  X, 
  ArrowRight,
  CheckCircle2,
  Award,
  ExternalLink,
  Search,
  MessageSquare,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Page = 'home' | 'about' | 'practice-areas' | 'attorneys' | 'results' | 'testimonials' | 'blog' | 'contact' | 'privacy' | 'terms' | 'disclaimer';

interface PracticeArea {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  longDescription: string;
  cases: string[];
}

interface Attorney {
  id: string;
  name: string;
  role: string;
  image: string;
  education: string[];
  admissions: string[];
  experience: string;
  notableCases: string[];
  memberships: string[];
}

// --- Data ---

const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'corporate',
    title: 'Corporate Law',
    icon: <Building2 className="w-8 h-8" />,
    description: 'Strategic counsel for businesses of all sizes, from startups to global corporations.',
    longDescription: 'Our corporate law practice provides comprehensive legal support for business entities. We handle everything from formation and governance to complex mergers and acquisitions.',
    cases: ['Mergers & Acquisitions', 'Corporate Governance', 'Contract Negotiation', 'Intellectual Property']
  },
  {
    id: 'criminal',
    title: 'Criminal Defense',
    icon: <Gavel className="w-8 h-8" />,
    description: 'Aggressive representation to protect your rights and future against criminal charges.',
    longDescription: 'When your freedom is at stake, you need a defense team that is relentless and experienced. We handle state and federal criminal matters with discretion and vigor.',
    cases: ['White Collar Crime', 'DUI/DWI Defense', 'Drug Offenses', 'Federal Crimes']
  },
  {
    id: 'family',
    title: 'Family Law',
    icon: <HeartHandshake className="w-8 h-8" />,
    description: 'Compassionate guidance through divorce, custody, and complex family transitions.',
    longDescription: 'We understand the emotional weight of family legal matters. Our goal is to achieve the best possible outcome for you and your loved ones through mediation or litigation.',
    cases: ['Divorce & Separation', 'Child Custody', 'Asset Division', 'Prenuptial Agreements']
  },
  {
    id: 'injury',
    title: 'Personal Injury',
    icon: <Shield className="w-8 h-8" />,
    description: 'Dedicated advocacy for victims of accidents and negligence to secure fair compensation.',
    longDescription: 'If you have been injured due to someone else\'s negligence, we fight to ensure you receive the compensation you deserve for medical bills, lost wages, and pain and suffering.',
    cases: ['Car Accidents', 'Medical Malpractice', 'Workplace Injuries', 'Product Liability']
  },
  {
    id: 'real-estate',
    title: 'Real Estate Law',
    icon: <Home className="w-8 h-8" />,
    description: 'Expert legal support for residential and commercial real estate transactions and disputes.',
    longDescription: 'Our real estate team handles complex property matters, ensuring that your investments are protected and transactions proceed smoothly without legal hurdles.',
    cases: ['Commercial Leasing', 'Property Disputes', 'Title Insurance', 'Land Use & Zoning']
  },
  {
    id: 'estate',
    title: 'Estate Planning',
    icon: <Scale className="w-8 h-8" />,
    description: 'Securing your legacy and protecting your family\'s future through comprehensive planning.',
    longDescription: 'We help you navigate the complexities of estate planning, ensuring your wishes are honored and your assets are distributed according to your plan.',
    cases: ['Wills & Trusts', 'Probate Administration', 'Power of Attorney', 'Tax Planning']
  }
];

const ATTORNEYS: Attorney[] = [
  {
    id: 'sharma',
    name: 'Arjun Sharma',
    role: 'Senior Partner',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    education: ['LL.B., National Law School of India University', 'LL.M., Harvard Law School'],
    admissions: ['Bar Council of India', 'Supreme Court of India'],
    experience: '30+ years of experience in high-stakes corporate litigation and international arbitration.',
    notableCases: ['Lead counsel in $500M tech merger', 'Successfully defended Fortune 100 CEO in federal court'],
    memberships: ['Bar Association of India', 'International Bar Association']
  },
  {
    id: 'bharadwaj',
    name: 'Esha Bharadwaj',
    role: 'Managing Partner',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    education: ['LL.B., National Law University, Delhi', 'B.S., Georgetown University'],
    admissions: ['Bar Council of India', 'Supreme Court of India'],
    experience: 'Specializes in complex criminal defense and white-collar investigations with a focus on civil rights.',
    notableCases: ['Acquittal in high-profile federal fraud case', 'Negotiated landmark settlement for environmental group'],
    memberships: ['National Association of Criminal Defense Lawyers', 'Bar Association of India']
  }
];

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string, id: Page }[] = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Practice Areas', id: 'practice-areas' },
    { label: 'Attorneys', id: 'attorneys' },
    { label: 'Results', id: 'results' },
    { label: 'Insights', id: 'blog' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setPage('home')}
        >
          <div className="bg-gold p-1.5 rounded-sm group-hover:bg-gold-light transition-colors">
            <Scale className="text-navy w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-serif text-xl font-bold tracking-tight leading-none">INDUSLAW</span>
            <span className="text-gold text-[10px] uppercase tracking-[0.2em] font-medium">Attorneys at Law</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-gold ${currentPage === item.id ? 'text-gold' : 'text-white'}`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setPage('contact')}
            className="bg-gold hover:bg-gold-light text-navy px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Consultation
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 w-full bg-navy border-t border-white/10 shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setPage(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left text-lg font-serif transition-colors ${currentPage === item.id ? 'text-gold' : 'text-white'}`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => {
                  setPage('contact');
                  setIsMobileMenuOpen(false);
                }}
                className="bg-gold text-navy py-3 font-bold uppercase tracking-widest mt-2"
              >
                Free Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-gold p-1.5 rounded-sm">
              <Scale className="text-navy w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-tight leading-none">INDUSLAW</span>
              <span className="text-gold text-[10px] uppercase tracking-[0.2em] font-medium">Attorneys at Law</span>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Providing sophisticated legal solutions with integrity and excellence for over 25 years. Our commitment to our clients is unwavering.
          </p>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-navy transition-all">
              <Users className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-navy transition-all">
              <Briefcase className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold mb-6 text-gold">Practice Areas</h4>
          <ul className="space-y-3 text-sm text-white/60">
            {PRACTICE_AREAS.map(area => (
              <li key={area.id} className="hover:text-gold cursor-pointer transition-colors flex items-center gap-2" onClick={() => setPage('practice-areas')}>
                <ChevronRight className="w-3 h-3" /> {area.title}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold mb-6 text-gold">Quick Links</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="hover:text-gold cursor-pointer transition-colors" onClick={() => setPage('about')}>About the Firm</li>
            <li className="hover:text-gold cursor-pointer transition-colors" onClick={() => setPage('attorneys')}>Our Attorneys</li>
            <li className="hover:text-gold cursor-pointer transition-colors" onClick={() => setPage('results')}>Case Results</li>
            <li className="hover:text-gold cursor-pointer transition-colors" onClick={() => setPage('blog')}>Legal Insights</li>
            <li className="hover:text-gold cursor-pointer transition-colors" onClick={() => setPage('contact')}>Contact Us</li>
            <li className="hover:text-gold cursor-pointer transition-colors flex items-center gap-2">
              <Lock className="w-3 h-3" /> Client Portal
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold mb-6 text-gold">Contact Info</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0" />
              <span>IndusLaw House, 101, MG Road,<br />Bangalore, Karnataka 560001</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-gold shrink-0" />
              <span>+91 8233135505</span>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 text-gold shrink-0" />
              <span>contact@induslaw.com</span>
            </li>
            <li className="flex gap-3">
              <Clock className="w-5 h-5 text-gold shrink-0" />
              <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] uppercase tracking-widest text-white/40">
        <p>© 2026 IndusLaw Attorneys at Law. All Rights Reserved.</p>
        <div className="flex gap-8">
          <button onClick={() => setPage('privacy')} className="hover:text-gold">Privacy Policy</button>
          <button onClick={() => setPage('terms')} className="hover:text-gold">Terms of Service</button>
          <button onClick={() => setPage('disclaimer')} className="hover:text-gold">Legal Disclaimer</button>
        </div>
      </div>
    </footer>
  );
};

// --- Page Content ---

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1920" 
            alt="Law office" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-12 bg-gold" />
              <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold">Excellence in Advocacy</span>
            </div>
            <h1 className="text-5xl md:text-7xl text-white font-serif font-bold leading-tight mb-8">
              Strategic Legal Solutions.<br />
              <span className="text-gold italic">Proven Results.</span>
            </h1>
            <p className="text-lg text-white/70 mb-10 leading-relaxed max-w-xl">
              With over 25 years of experience, IndusLaw provides sophisticated representation for complex legal challenges. We fight for your rights with integrity and precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setPage('contact')}
                className="bg-gold hover:bg-gold-light text-navy px-8 py-4 font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 group"
              >
                Schedule a Consultation <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                className="border border-white/30 hover:border-white text-white px-8 py-4 font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Now
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-gold rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-navy py-16 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Years Experience', value: '25+' },
            { label: 'Cases Won', value: '1,000+' },
            { label: 'Global Reach', value: '10+' },
            { label: 'Attorneys', value: '15+' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-serif font-bold text-gold mb-2">{stat.value}</div>
              <div className="text-white/50 uppercase tracking-widest text-[10px] font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Practice Areas Preview */}
      <section className="py-24 bg-off-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">Comprehensive Practice Areas</h2>
            <p className="text-charcoal/60 leading-relaxed">
              We provide expert legal counsel across a wide range of specialties, ensuring our clients receive the highest level of service and results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRACTICE_AREAS.map((area) => (
              <motion.div 
                key={area.id}
                whileHover={{ y: -10 }}
                className="bg-white p-10 shadow-sm border border-black/5 group hover:shadow-xl transition-all"
              >
                <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                  {area.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-navy mb-4">{area.title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed mb-8">
                  {area.description}
                </p>
                <button 
                  onClick={() => setPage('practice-areas')}
                  className="text-navy text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:text-gold transition-colors"
                >
                  Learn More <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Client Success</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-8">What Our Clients Say</h2>
              <div className="space-y-8">
                {[
                  {
                    text: "IndusLaw handled my corporate merger with incredible precision. Their attention to detail and strategic thinking saved us millions.",
                    author: "Robert Chen",
                    role: "CEO, TechFlow Systems",
                    rating: 5
                  },
                  {
                    text: "In a very difficult family matter, Esha Bharadwaj provided not just legal expertise, but genuine compassion. I couldn't have asked for better representation.",
                    author: "Sarah Jenkins",
                    role: "Private Client",
                    rating: 5
                  }
                ].map((t, i) => (
                  <div key={i} className="bg-off-white p-8 border-l-4 border-gold italic">
                    <div className="flex gap-1 mb-4">
                      {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold text-gold" />)}
                    </div>
                    <p className="text-charcoal/80 mb-6 leading-relaxed">"{t.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center font-serif font-bold text-navy">
                        {t.author[0]}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy">{t.author}</div>
                        <div className="text-xs text-charcoal/50">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1521791136364-798a7bc0d262?auto=format&fit=crop&q=80&w=800" 
                alt="Lawyers meeting" 
                className="rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-off-white border-y border-black/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center gap-2 font-serif font-bold text-xl"><Shield className="w-8 h-8" /> BAR ASSOCIATION</div>
          <div className="flex items-center gap-2 font-serif font-bold text-xl"><Award className="w-8 h-8" /> TOP RATED 2025</div>
          <div className="flex items-center gap-2 font-serif font-bold text-xl"><Scale className="w-8 h-8" /> LEGAL ELITE</div>
          <div className="flex items-center gap-2 font-serif font-bold text-xl"><CheckCircle2 className="w-8 h-8" /> SUPER LAWYERS</div>
        </div>
      </section>
      {/* Consultation Form Section */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-gold)_0%,_transparent_70%)]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Confidential Consultation</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">Schedule Your Strategic Legal Review</h2>
              <p className="text-white/60 mb-10 leading-relaxed">
                Our team of experienced attorneys is ready to provide the strategic counsel you need. Fill out the form to schedule a confidential review of your case.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-gold" />
                  <span>Confidential Case Evaluation</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-gold" />
                  <span>Experienced Legal Counsel</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-gold" />
                  <span>Strategic Planning Session</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 md:p-10 shadow-2xl rounded-sm">
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Consultation requested successfully!'); }}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Name</label>
                    <input type="text" className="w-full bg-off-white p-3 text-sm outline-none focus:ring-1 focus:ring-gold" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Email</label>
                    <input type="email" className="w-full bg-off-white p-3 text-sm outline-none focus:ring-1 focus:ring-gold" placeholder="john@example.com" required />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Phone</label>
                  <input type="tel" className="w-full bg-off-white p-3 text-sm outline-none focus:ring-1 focus:ring-gold" placeholder="(555) 000-0000" required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Practice Area</label>
                  <select className="w-full bg-off-white p-3 text-sm outline-none focus:ring-1 focus:ring-gold">
                    <option>Corporate Law</option>
                    <option>Criminal Defense</option>
                    <option>Family Law</option>
                    <option>Personal Injury</option>
                    <option>Real Estate Law</option>
                    <option>Estate Planning</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Message</label>
                  <textarea className="w-full bg-off-white p-3 text-sm outline-none focus:ring-1 focus:ring-gold resize-none" rows={3} placeholder="Briefly describe your case..."></textarea>
                </div>
                <button type="submit" className="w-full bg-navy text-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-gold hover:text-navy transition-all">
                  Request Consultation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="pt-32 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          <div>
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our History</span>
            <h1 className="text-5xl font-serif font-bold text-navy mb-8">A Legacy of Excellence</h1>
            <p className="text-charcoal/70 leading-relaxed mb-6">
              Founded in 1998 by Arjun Sharma and Esha Bharadwaj, our firm was built on the principle that every client deserves sophisticated, high-caliber legal representation combined with personal attention.
            </p>
            <p className="text-charcoal/70 leading-relaxed mb-8">
              Over the past two decades, we have grown from a boutique practice into a premier full-service law firm, representing individuals and corporations in their most critical legal matters.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-gold font-serif text-2xl font-bold mb-2">Our Mission</h4>
                <p className="text-sm text-charcoal/60">To deliver exceptional legal results through strategic innovation and unwavering integrity.</p>
              </div>
              <div>
                <h4 className="text-gold font-serif text-2xl font-bold mb-2">Our Values</h4>
                <p className="text-sm text-charcoal/60">Excellence, Transparency, Dedication, and Ethical Advocacy in every case.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
              alt="Office" 
              className="rounded-lg shadow-xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-6 -right-6 bg-navy text-white p-8 rounded-sm">
              <div className="text-3xl font-serif font-bold text-gold">25+</div>
              <div className="text-[10px] uppercase tracking-widest font-bold">Years of Service</div>
            </div>
          </div>
        </div>

        <div className="bg-off-white p-12 lg:p-20 rounded-lg">
          <h2 className="text-3xl font-serif font-bold text-navy mb-12 text-center">Why Choose IndusLaw?</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Strategic Approach',
                desc: 'We don\'t just react; we anticipate. Our proactive strategies are designed to achieve your goals efficiently.',
                icon: <Briefcase className="w-10 h-10 text-gold" />
              },
              {
                title: 'Proven Track Record',
                desc: 'Our history of successful verdicts and settlements speaks for itself. We know how to win.',
                icon: <Award className="w-10 h-10 text-gold" />
              },
              {
                title: 'Client-Centric',
                desc: 'You are our priority. We maintain open communication and provide tailored solutions for your unique needs.',
                icon: <Users className="w-10 h-10 text-gold" />
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="flex justify-center mb-6">{item.icon}</div>
                <h3 className="text-xl font-serif font-bold text-navy mb-4">{item.title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PracticeAreasPage = () => {
  return (
    <div className="pt-32 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Services</span>
          <h1 className="text-5xl font-serif font-bold text-navy mb-6">Expertise You Can Trust</h1>
          <p className="text-charcoal/60 max-w-2xl mx-auto">
            We offer specialized legal services across multiple disciplines, providing our clients with comprehensive support for any legal challenge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {PRACTICE_AREAS.map((area) => (
            <div key={area.id} className="bg-white p-10 shadow-sm border border-black/5 hover:shadow-md transition-all">
              <div className="text-gold mb-6">{area.icon}</div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-6">{area.title}</h2>
              <p className="text-charcoal/70 leading-relaxed mb-8">{area.longDescription}</p>
              <div className="grid grid-cols-1 gap-3 mb-10">
                {area.cases.map((c, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-charcoal/80">
                    <CheckCircle2 className="w-4 h-4 text-gold" /> {c}
                  </div>
                ))}
              </div>
              <button className="bg-navy text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all w-full">
                Consultation for {area.title}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AttorneysPage = () => {
  return (
    <div className="pt-32 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Team</span>
          <h1 className="text-5xl font-serif font-bold text-navy mb-6">World-Class Attorneys</h1>
          <p className="text-charcoal/60 max-w-2xl mx-auto">
            Our attorneys are recognized leaders in their fields, bringing decades of combined experience and a relentless commitment to excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {ATTORNEYS.map((at) => (
            <div key={at.id} className="bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all overflow-hidden group">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-2/5 overflow-hidden">
                  <img 
                    src={at.image} 
                    alt={at.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="lg:w-3/5 p-8">
                  <h3 className="text-2xl font-serif font-bold text-navy mb-1">{at.name}</h3>
                  <div className="text-gold text-xs font-bold uppercase tracking-widest mb-6">{at.role}</div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 mb-2">Education</h4>
                      <ul className="text-xs text-charcoal/70 space-y-1">
                        {at.education.map((e, i) => <li key={i}>{e}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40 mb-2">Bar Admissions</h4>
                      <ul className="text-xs text-charcoal/70 space-y-1">
                        {at.admissions.map((a, i) => <li key={i}>{a}</li>)}
                      </ul>
                    </div>
                    <p className="text-sm text-charcoal/60 leading-relaxed italic">
                      "{at.experience}"
                    </p>
                    <button className="flex items-center gap-2 text-navy hover:text-gold transition-colors text-xs font-bold uppercase tracking-widest">
                      View Full Profile <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', details: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Contact Us</span>
            <h1 className="text-5xl font-serif font-bold text-navy mb-8">Schedule Your Consultation</h1>
            <p className="text-charcoal/70 leading-relaxed mb-12">
              We are ready to listen and provide the strategic legal guidance you need. Fill out the form below, and one of our legal professionals will contact you shortly.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-off-white rounded-full flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-navy text-lg mb-1">Our Office</h4>
                  <p className="text-charcoal/60 text-sm">IndusLaw House, 101, MG Road,<br />Bangalore, Karnataka 560001</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-off-white rounded-full flex items-center justify-center text-gold shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-navy text-lg mb-1">Phone</h4>
                  <p className="text-charcoal/60 text-sm">+91 8233135505<br />Emergency: +91 8233135505</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-off-white rounded-full flex items-center justify-center text-gold shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-navy text-lg mb-1">Email</h4>
                  <p className="text-charcoal/60 text-sm">contact@induslaw.com<br />billing@induslaw.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12 h-64 bg-off-white rounded-lg overflow-hidden relative border border-black/5">
              <div className="absolute inset-0 flex items-center justify-center text-charcoal/30 flex-col gap-2">
                <MapPin className="w-8 h-8" />
                <span className="text-xs uppercase tracking-widest font-bold">Interactive Map Integration</span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" 
                alt="Map placeholder" 
                className="w-full h-full object-cover opacity-20"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="bg-white p-10 shadow-2xl border border-black/5">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-navy mb-4">Request Received</h3>
                <p className="text-charcoal/60">Thank you for reaching out. A member of our team will contact you within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Full Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-off-white border-none p-4 text-sm focus:ring-2 focus:ring-gold outline-none transition-all"
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={e => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Email Address</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-off-white border-none p-4 text-sm focus:ring-2 focus:ring-gold outline-none transition-all"
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full bg-off-white border-none p-4 text-sm focus:ring-2 focus:ring-gold outline-none transition-all"
                    placeholder="(555) 000-0000"
                    value={formState.phone}
                    onChange={e => setFormState({...formState, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-charcoal/40">Case Details</label>
                  <textarea 
                    required
                    rows={5}
                    className="w-full bg-off-white border-none p-4 text-sm focus:ring-2 focus:ring-gold outline-none transition-all resize-none"
                    placeholder="Briefly describe your legal matter..."
                    value={formState.details}
                    onChange={e => setFormState({...formState, details: e.target.value})}
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-navy text-white py-5 font-bold uppercase tracking-widest hover:bg-gold hover:text-navy transition-all flex items-center justify-center gap-2"
                >
                  Submit Request <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] text-charcoal/40 text-center uppercase tracking-widest">
                  Confidential & Secure Submission
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [showConsultationPopup, setShowConsultationPopup] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  useEffect(() => {
    const timer = setTimeout(() => setShowConsultationPopup(true), 15000);
    return () => clearTimeout(timer);
  }, []);

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage setPage={setPage} />;
      case 'about': return <AboutPage />;
      case 'practice-areas': return <PracticeAreasPage />;
      case 'attorneys': return <AttorneysPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar currentPage={page} setPage={setPage} />
      
      <main className="flex-grow pt-20 lg:pt-0">
        {renderPage()}
      </main>

      <Footer setPage={setPage} />

      {/* Consultation Popup */}
      <AnimatePresence>
        {showConsultationPopup && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-8 z-[100] w-80 bg-white shadow-2xl border border-gold/20 p-6 rounded-sm"
          >
            <button 
              onClick={() => setShowConsultationPopup(false)}
              className="absolute top-2 right-2 text-charcoal/30 hover:text-navy"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="text-gold mb-4"><MessageSquare className="w-8 h-8" /></div>
            <h4 className="font-serif font-bold text-navy text-lg mb-2">Free Consultation</h4>
            <p className="text-sm text-charcoal/60 mb-6">Need immediate legal advice? Our team is available for a free initial consultation.</p>
            <button 
              onClick={() => {
                setPage('contact');
                setShowConsultationPopup(false);
              }}
              className="w-full bg-gold text-navy py-3 text-xs font-bold uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Form Modal (Triggered by Messaging Icon) */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-24 right-8 z-[100] w-full max-w-sm bg-white shadow-2xl border border-black/5 rounded-lg overflow-hidden"
          >
            <div className="bg-navy p-6 flex justify-between items-center">
              <h4 className="text-white font-serif font-bold">Contact Our Team</h4>
              <button onClick={() => setIsChatOpen(false)} className="text-white/60 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsChatOpen(false); alert('Message sent successfully!'); }}>
                <input type="text" placeholder="Your Name" className="w-full bg-off-white p-3 text-sm outline-none focus:ring-1 focus:ring-gold" required />
                <input type="email" placeholder="Email Address" className="w-full bg-off-white p-3 text-sm outline-none focus:ring-1 focus:ring-gold" required />
                <textarea placeholder="How can we help?" rows={4} className="w-full bg-off-white p-3 text-sm outline-none focus:ring-1 focus:ring-gold resize-none" required></textarea>
                <button type="submit" className="w-full bg-gold text-navy py-3 font-bold uppercase tracking-widest text-xs">Send Message</button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messaging Icon - Shifted to bottom right */}
      <button 
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-8 right-8 z-50 bg-navy text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center hover:bg-gold hover:text-navy transition-all group"
      >
        {isChatOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform" />}
      </button>
    </div>
  );
}
