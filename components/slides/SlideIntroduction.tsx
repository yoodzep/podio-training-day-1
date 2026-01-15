'use client'

import { useState } from 'react'

interface TabContent {
  title: string
  description: string
  points: string[]
  icon: React.ReactNode
}

const tabs: Record<string, TabContent> = {
  what: {
    title: 'What is Podio?',
    description: 'Podio is a flexible, cloud-based work management platform that helps teams organise, track, and collaborate on work in one unified space.',
    points: [
      'A customisable workspace platform developed by Citrix (now part of the Citrix family)',
      'Allows teams to build their own business applications without coding',
      'Combines project management, CRM, task tracking, and communication in one tool',
      'Cloud-based solution accessible from anywhere via web browser or mobile app',
      'Integrates with 500+ external services including Google Drive, Dropbox, and Zapier',
      'Used by over 500,000 organisations worldwide for streamlined operations',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
  },
  capabilities: {
    title: 'What Can You Do in Podio?',
    description: 'Podio transforms how teams work by providing powerful tools for organisation, automation, and collaboration.',
    points: [
      'Build custom apps: Create tailored applications for CRM, project tracking, HR, inventory, and more',
      'Manage projects: Track tasks, deadlines, milestones, and team progress with visual workflows',
      'Automate processes: Set up automated workflows to reduce manual work and eliminate errors',
      'Collaborate in real-time: Share files, comments, and updates with team members instantly',
      'Generate reports: Create custom reports and dashboards for data-driven decisions',
      'Track client relationships: Manage contacts, deals, and communications in one centralised place',
      'Organise documents: Store and share files with version control and easy search',
      'Integrate tools: Connect with email, calendars, accounting software, and hundreds of other apps',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  simplify: {
    title: 'How Does Podio Simplify Complex Work?',
    description: 'Podio brings structure to chaos by providing a flexible framework that adapts to your unique workflow needs.',
    points: [
      'Centralised information: No more scattered spreadsheets—everything lives in one accessible place',
      'Visual organisation: Use workspaces and apps to structure work in a way that makes sense to your team',
      'Reduced email clutter: All communication happens in context, attached to relevant tasks and projects',
      'Consistent processes: Create standardised workflows that ensure nothing falls through the cracks',
      'Quick onboarding: New team members can understand processes immediately with clear app structures',
      'Scalable systems: Start simple and add complexity as your needs grow without starting over',
      'Mobile accessibility: Manage work on the go with full-featured mobile apps',
      'Real-time visibility: Everyone sees the same up-to-date information, eliminating confusion',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  takeaway: {
    title: 'Key Takeaways',
    description: 'Remember these essential points about Podio as you begin your journey with this powerful platform.',
    points: [
      'Flexibility is key: Unlike rigid software, Podio moulds to YOUR processes, not the other way around',
      'No coding required: Anyone can build powerful business apps with drag-and-drop simplicity',
      'It grows with you: Start with basic needs and expand functionality as your team matures',
      'Collaboration first: Podio is designed around teamwork, not isolated individual tasks',
      'Data ownership: Your data stays in your control with robust export and backup options',
      'Integration-ready: Podio plays well with tools you already use, enhancing rather than replacing',
      'Cost-effective: Replace multiple subscriptions with one unified platform',
      'Support available: Access extensive documentation, community forums, and professional support',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
}

export default function SlideIntroduction() {
  const [activeTab, setActiveTab] = useState<string>('what')
  
  const currentTab = tabs[activeTab]

  return (
    <div className="slide-container relative min-h-screen pt-20">
      {/* Slide Number */}
      <div className="absolute top-24 left-6 md:left-12 lg:left-24">
        <span className="text-xs font-mono text-body/50">01</span>
      </div>
      
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-heading mb-4">
          Podio Introduction
        </h1>
        <p className="text-body text-lg md:text-xl max-w-2xl mx-auto">
          Your gateway to flexible, powerful work management
        </p>
      </div>
      
      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {Object.entries(tabs).map(([key, tab]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeTab === key
                ? 'bg-gradient-to-r from-[#889AFE] to-[#FF6495] text-white shadow-lg'
                : 'bg-white/5 text-body hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            {tab.title.split('?')[0].replace('What is Podio', 'What is Podio').replace('What Can You Do in Podio', 'Capabilities').replace('How Does Podio Simplify Complex Work', 'Simplify Work')}
          </button>
        ))}
      </div>
      
      {/* Content Card */}
      <div className="max-w-5xl mx-auto">
        <div className="card-glass p-8 md:p-12 glow-purple transition-all duration-500">
          {/* Icon and Title */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#889AFE]/20 to-[#FF6495]/20 flex items-center justify-center text-[#889AFE]">
              {currentTab.icon}
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-subheading-pink">
              {currentTab.title}
            </h2>
          </div>
          
          {/* Description */}
          <p className="text-body text-lg mb-8 leading-relaxed">
            {currentTab.description}
          </p>
          
          {/* Points Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {currentTab.points.map((point, index) => (
              <div 
                key={index}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#889AFE]/30 transition-all duration-300 group"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-[#889AFE] to-[#98E9ED] flex items-center justify-center mt-0.5">
                  <span className="text-xs font-bold text-slate-950">{index + 1}</span>
                </div>
                <p className="text-white/80 group-hover:text-white transition-colors duration-300 text-sm leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-12 right-12 hidden lg:block">
        <div className="w-32 h-32 border border-[#889AFE]/20 rounded-3xl rotate-12 animate-float" />
      </div>
    </div>
  )
}
