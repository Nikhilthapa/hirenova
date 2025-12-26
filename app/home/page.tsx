'use client';

import React, { useState } from 'react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();
  const [activeTalentCategory, setActiveTalentCategory] = useState('Software Engineers');
  const [activeJobCategory, setActiveJobCategory] = useState('UI UX Designer');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const talentCategories = ['Software Engineers', 'MERN Engineers', 'Full Stack Developers', 'Data Scientist', 'DevOps', 'UI UX Designer'];
  const jobCategories = ['Software Engineers', 'MERN Engineers', 'Full Stack Developers', 'Data Scientist', 'DevOps', 'UI UX Designer'];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      title: 'Head of Talent, Northwind Studio',
      quote: 'The built-in workflow and applicant tracking finally gave our hiring team clarity. Everyone uses the same pipeline, and nothing slips through the cracks.',
      image: '/api/placeholder/80/80'
    }
  ];

  const faqs = [
    {
      question: 'How Does The Platform Match Me With The Right Talent Or Job?',
      answer: 'Our AI-powered matching system analyzes your profile, skills, and preferences to connect you with the most relevant opportunities. For employers, we match job requirements with candidate profiles to find the perfect fit.'
    },
    {
      question: 'Are The Candidates And Companies Verified?',
      answer: 'Yes, all candidates and companies go through a verification process to ensure authenticity and quality. We maintain a high-quality talent pool by verifying profiles, experience, and credentials.'
    },
    {
      question: 'Is It Free To Create A Profile Or Post A Job?',
      answer: 'Creating a profile is completely free. For job postings, we offer both free and premium options depending on your needs. Contact us to learn more about our pricing plans.'
    },
    {
      question: 'How Long Does It Take To Start Receiving Matches?',
      answer: 'Once your profile is complete and verified, you can start receiving matches within 24-48 hours. The matching process is continuous, so you\'ll receive new opportunities as they become available.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#110128] via-[#1a0538] to-[#0d0217]">
      {/* Header */}
      <header className="w-full px-6 sm:px-8 lg:px-12 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <div className="relative group">
              <button className="text-white hover:text-primary transition-colors flex items-center gap-1">
                Build Your Team <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
            </div>
            <div className="relative group">
              <button className="text-white hover:text-primary transition-colors flex items-center gap-1">
                Find Job <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
            </div>
            <a href="#about" className="text-white hover:text-primary transition-colors">About Us</a>
            <a href="#contact" className="text-white hover:text-primary transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-3 sm:gap-4">
            <Button 
              variant="primary" 
              className="hidden sm:block w-auto px-4 py-2"
              onClick={() => router.push('/signup')}
            >
              Build Your Team
            </Button>
            <Button 
              variant="secondary" 
              className="hidden sm:block w-auto px-4 py-2 border-primary"
              onClick={() => router.push('/signup')}
            >
              Find a Job
            </Button>
            <button className="md:hidden text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-primary text-sm sm:text-base mb-4">A Smarter Way to Work & Hire.</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight">
            Where Top Talent Meets<br />Next-Level Hiring.
          </h1>
          <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-3xl mx-auto mb-8 sm:mb-12 leading-relaxed">
            A modern platform where job seekers stand out, companies hire smarter, and the entire hiring process becomes faster, clearer, and more transparent for everyone involved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Button 
              variant="primary" 
              className="w-full sm:w-auto px-8 py-3 text-base flex items-center justify-center gap-2"
              onClick={() => router.push('/signup')}
            >
              Build Your Team <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Button>
            <Button 
              variant="secondary" 
              className="w-full sm:w-auto px-8 py-3 text-base border-primary flex items-center justify-center gap-2"
              onClick={() => router.push('/signup')}
            >
              Find a Job <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                Loved by teams and talent worldwide.
              </h2>
              <p className="text-white/80 text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
                Real stories from people who use our platform to hire faster and get hired smarter.
              </p>
              <Button 
                variant="primary" 
                className="w-full sm:w-auto px-6 py-3 flex items-center justify-center gap-2"
              >
                See More <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Button>
            </div>
            <div className="relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`bg-card border rounded-2xl p-6 sm:p-8 ${index === 1 ? 'border-primary shadow-lg shadow-primary/20' : 'border-border'} ${index !== 0 ? 'mt-4' : ''}`}
                  style={{ zIndex: testimonials.length - index }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold text-lg sm:text-xl">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-white font-semibold text-base sm:text-lg">{testimonial.name}</h3>
                        <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      </div>
                      <p className="text-white/60 text-sm">{testimonial.title}</p>
                    </div>
                  </div>
                  <p className="text-white/80 text-sm sm:text-base leading-relaxed">{testimonial.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-primary text-sm sm:text-base mb-4">Clarity At Every Step.</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
              Hire Smarter in 4 Simple Steps.
            </h2>
            <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-3xl mx-auto">
              Find the right talent without the noise. Our streamlined process connects you with vetted, high-quality candidates quickly, clearly, and efficiently.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 border-t-2 border-dashed border-border" style={{ top: '6rem' }}></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
              {[
                {
                  number: '1',
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  ),
                  title: "Tell us what you're looking for.",
                  description: "Share your role, requirements, and expectations. We analyze your needs to ensure you get perfectly matched talent."
                },
                {
                  number: '2',
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  ),
                  title: "Explore curated, pre-vetted talent.",
                  description: "Get handpicked candidates that match your criteria. Every profile is verified, skilled, and ready to contribute."
                },
                {
                  number: '3',
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  ),
                  title: "Interview effortlessly.",
                  description: "Choose the talent that fits your goals. We streamline interviews so your hiring journey is fast and easy."
                },
                {
                  number: '4',
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: "Hire with full confidence.",
                  description: "Once you select your candidate, we guide the onboarding process and ensure everything starts on the right foot."
                }
              ].map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 text-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-primary flex items-center justify-center">
                      <span className="text-white font-bold text-2xl sm:text-3xl">{step.number}</span>
                    </div>
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      {step.icon}
                    </div>
                    <h3 className="text-white font-semibold text-base sm:text-lg mb-3">{step.title}</h3>
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12 sm:mt-16">
            <Button 
              variant="primary" 
              className="w-full sm:w-auto px-8 py-3 text-base flex items-center justify-center gap-2 mx-auto"
              onClick={() => router.push('/signup')}
            >
              Build Your Team <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Button>
          </div>
        </div>
      </section>

      {/* Talent Browsing Section */}
      <section className="w-full px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12 overflow-x-auto pb-2">
            {talentCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTalentCategory(category)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-sm sm:text-base font-medium whitespace-nowrap transition-all ${
                  activeTalentCategory === category
                    ? 'bg-gradient-primary text-white'
                    : 'bg-card border border-border text-white/70 hover:text-white hover:border-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="bg-card border border-border rounded-2xl p-6 sm:p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-xl sm:text-2xl">J</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-white font-semibold text-lg sm:text-xl">Jack</h3>
                      <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      <svg className="w-4 h-4 text-white/60 hover:text-primary cursor-pointer" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    </div>
                    <p className="text-white/80 text-sm sm:text-base mb-2">Full Stack Developer</p>
                    <p className="text-white/60 text-xs sm:text-sm mb-2">3.5 years experience</p>
                    <p className="text-white/60 text-xs sm:text-sm">Current CTC: ₹12 LPA</p>
                  </div>
                </div>
                <div className="mb-4">
                  <Button variant="primary" className="w-full mb-4 text-sm py-2">
                    Profile
                  </Button>
                  <div className="flex flex-wrap gap-2">
                    {['HTML5', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'API'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-primary/20 text-primary rounded-lg text-xs sm:text-sm">
                        {skill}
                      </span>
                    ))}
                    <button className="px-3 py-1 bg-card border border-border text-white rounded-lg text-xs sm:text-sm hover:border-primary transition-colors">
                      View CV
                    </button>
                  </div>
                </div>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                  Full-Stack Developer with strong expertise in React, Node.js, TypeScript, and modern backend technologies. Experienced in building scalable, high-performance web applications, designing secure APIs, integrating databases, and delivering seamless user experiences. Proficient in cloud deployments, version control, Agile workflows, and more.
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <Button 
              variant="primary" 
              className="w-full sm:w-auto px-8 py-3 text-base flex items-center justify-center gap-2 mx-auto"
            >
              Browse more profile <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Button>
          </div>
        </div>
      </section>

      {/* Job Seeker Path Section */}
      <section className="w-full px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <p className="text-primary text-sm sm:text-base mb-4">Your Path To Success</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                A Simple Path to Your Next Opportunity
              </h2>
              <p className="text-white/80 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed">
                From creating your profile to landing the job — our AI-powered platform helps you get hired faster and more confidently.
              </p>
              <Button 
                variant="primary" 
                className="w-full sm:w-auto px-8 py-3 text-base flex items-center justify-center gap-2"
                onClick={() => router.push('/signup')}
              >
                Find Job Now <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Button>
            </div>
            <div className="relative">
              <div className="space-y-6 sm:space-y-8">
                {[
                  {
                    step: '1',
                    title: 'Create your profile & upload your resume',
                    description: 'Add your basic details, experience, and skills — then upload your resume to showcase your work history. This helps employers understand your strong fits clearly and quickly.',
                    active: true
                  },
                  {
                    step: '2',
                    title: 'Get verified',
                    description: 'Our team reviews your profile to ensure accuracy and completeness, increasing your chances of securing top opportunities.',
                    active: false
                  },
                  {
                    step: '3',
                    title: 'Receive interview invites',
                    description: 'Based on your profile and preferences, receive tailored interview invitations from top companies.',
                    active: false
                  },
                  {
                    step: '4',
                    title: 'Start working',
                    description: 'Accept an offer, onboard seamlessly, and commence your new role. We\'re here to support you every step of the way.',
                    active: false
                  }
                ].map((item, index) => (
                  <div key={index} className="relative flex gap-4 sm:gap-6">
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center font-bold text-lg sm:text-xl ${
                        item.active ? 'bg-gradient-primary text-white' : 'bg-card border border-border text-white/60'
                      }`}>
                        {item.step}
                      </div>
                      {index < 3 && (
                        <div className="w-0.5 h-full bg-border mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-6 sm:pb-8">
                      <h3 className={`text-base sm:text-lg font-semibold mb-2 ${item.active ? 'text-white' : 'text-white/70'}`}>
                        {item.title}
                      </h3>
                      <p className="text-white/60 text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Browsing Section */}
      <section className="w-full px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12 overflow-x-auto pb-2">
            {jobCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveJobCategory(category)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-sm sm:text-base font-medium whitespace-nowrap transition-all ${
                  activeJobCategory === category
                    ? 'bg-gradient-primary text-white'
                    : 'bg-card border border-border text-white/70 hover:text-white hover:border-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-card border border-border rounded-2xl p-6 sm:p-8 relative">
                <button className="absolute top-4 right-4 text-white/60 hover:text-primary transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                </button>
                <h3 className="text-white font-semibold text-lg sm:text-xl mb-2">Product Designer</h3>
                <p className="text-white/80 text-sm sm:text-base mb-1">Spark Global</p>
                <p className="text-white/60 text-xs sm:text-sm mb-4">Remote (Full-time)</p>
                <div className="space-y-2 mb-4">
                  <p className="text-white/70 text-xs sm:text-sm">3-5 years experience</p>
                  <p className="text-white/70 text-xs sm:text-sm">₹12 LPA</p>
                  <p className="text-white/60 text-xs">2 weeks ago</p>
                </div>
                <Button variant="primary" className="w-full text-sm py-2">
                  Apply Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-primary text-sm sm:text-base mb-4">In Case You're Wondering</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-white/80 text-sm sm:text-base md:text-lg">
              Everything you need to know about getting started, hiring, and using our platform — all in one place.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full px-6 sm:px-8 py-4 sm:py-6 flex items-center justify-between text-left hover:bg-card/80 transition-colors"
                >
                  <span className="text-white font-medium text-sm sm:text-base pr-4">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                      expandedFAQ === index ? 'rotate-45' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
                {expandedFAQ === index && (
                  <div className="px-6 sm:px-8 pb-4 sm:pb-6">
                    <p className="text-white/70 text-sm sm:text-base leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <button className="text-primary hover:text-primary-dark transition-colors flex items-center justify-center gap-2 mx-auto text-sm sm:text-base">
              Load More FAQs <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="w-full px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-primary text-sm sm:text-base mb-4">One Step Away</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Your next big opportunity is one click away.
          </h2>
          <p className="text-white/80 text-sm sm:text-base md:text-lg mb-8 sm:mb-12 max-w-2xl mx-auto">
            Unlock smarter hiring, better talent, and rapid growth — all in one powerful platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Button 
              variant="primary" 
              className="w-full sm:w-auto px-8 py-3 text-base flex items-center justify-center gap-2"
              onClick={() => router.push('/signup')}
            >
              Build Your Team <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Button>
            <Button 
              variant="secondary" 
              className="w-full sm:w-auto px-8 py-3 text-base border-primary flex items-center justify-center gap-2"
              onClick={() => router.push('/signup')}
            >
              Find A Job <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

