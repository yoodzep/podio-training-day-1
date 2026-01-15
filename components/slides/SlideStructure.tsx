'use client'

import { useState } from 'react'

interface StructureLevel {
  name: string
  description: string
  details: string[]
  color: string
  icon: React.ReactNode
}

const structureLevels: StructureLevel[] = [
  {
    name: 'Organisation',
    description: 'The highest level in Podio that represents your company or team entity.',
    details: [
      'Contains all workspaces, apps, and members',
      'Centralised billing and subscription management',
      'Organisation-wide settings and branding',
      'User management and access control',
      'Multiple organisations can be managed from one account',
    ],
    color: '#889AFE',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    name: 'Workspace',
    description: 'Dedicated spaces within your organisation for teams, projects, or departments.',
    details: [
      'Group related apps together for easy navigation',
      'Set specific member permissions per workspace',
      'Private or shared visibility options',
      'Activity stream shows all workspace updates',
      'Can be used for departments, clients, or project types',
    ],
    color: '#FF6495',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    name: 'App',
    description: 'Custom-built applications that store and manage specific types of data.',
    details: [
      'Define custom fields for your data structure',
      'Create views, filters, and reports',
      'Set up automated workflows and calculations',
      'Share apps across workspaces if needed',
      'Examples: CRM, Task Tracker, Inventory, HR Records',
    ],
    color: '#98E9ED',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
  },
  {
    name: 'Item',
    description: 'Individual records or entries within an app—the actual data you work with.',
    details: [
      'Each item has all the fields defined in the app',
      'Includes activity log, comments, and file attachments',
      'Can be linked to items in other apps',
      'Supports tasks, reminders, and notifications',
      'Examples: A contact, a project, an invoice, a task',
    ],
    color: '#FFB86C',
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
]

export default function SlideStructure() {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null)

  return (
    <div className="slide-container relative min-h-screen pt-20">
      {/* Slide Number */}
      <div className="absolute top-24 left-6 md:left-12 lg:left-24">
        <span className="text-xs font-mono text-body/50">02</span>
      </div>
      
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-heading mb-4">
          Podio Structure
        </h1>
        <p className="text-body text-lg md:text-xl max-w-2xl mx-auto">
          Understanding the hierarchical organisation of Podio
        </p>
      </div>
      
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Visual Diagram */}
          <div className="card-glass p-8 glow-purple">
            <h3 className="font-heading text-xl font-semibold text-subheading-teal mb-6 text-center">
              Hierarchy Diagram
            </h3>
            
            <div className="relative">
              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#889AFE" />
                    <stop offset="50%" stopColor="#FF6495" />
                    <stop offset="100%" stopColor="#98E9ED" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Structure Levels */}
              <div className="space-y-4 relative z-10">
                {structureLevels.map((level, index) => (
                  <div key={level.name} className="relative">
                    {/* Connector Line */}
                    {index > 0 && (
                      <div 
                        className="absolute left-1/2 -top-4 w-0.5 h-4 transform -translate-x-1/2"
                        style={{ background: `linear-gradient(to bottom, ${structureLevels[index - 1].color}, ${level.color})` }}
                      />
                    )}
                    
                    {/* Level Card */}
                    <button
                      onClick={() => setSelectedLevel(selectedLevel === index ? null : index)}
                      className={`w-full p-4 rounded-2xl border-2 transition-all duration-300 ${
                        selectedLevel === index
                          ? 'border-opacity-100 scale-105'
                          : 'border-opacity-30 hover:border-opacity-60 hover:scale-102'
                      }`}
                      style={{ 
                        borderColor: level.color,
                        background: selectedLevel === index 
                          ? `linear-gradient(135deg, ${level.color}15, ${level.color}05)` 
                          : 'rgba(255,255,255,0.03)'
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div 
                          className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ 
                            background: `linear-gradient(135deg, ${level.color}30, ${level.color}10)`,
                            color: level.color 
                          }}
                        >
                          {level.icon}
                        </div>
                        <div className="text-left flex-grow">
                          <h4 
                            className="font-heading text-lg font-bold mb-1"
                            style={{ color: level.color }}
                          >
                            {level.name}
                          </h4>
                          <p className="text-body text-sm line-clamp-2">
                            {level.description}
                          </p>
                        </div>
                        <svg 
                          className={`w-5 h-5 text-body transition-transform duration-300 ${selectedLevel === index ? 'rotate-180' : ''}`}
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>
                    
                    {/* Nesting Indicator */}
                    {index < structureLevels.length - 1 && (
                      <div className="flex justify-center my-2">
                        <div 
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{ 
                            background: `${level.color}20`,
                            color: level.color 
                          }}
                        >
                          contains ↓
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Details Panel */}
          <div className="card-glass p-8 glow-pink sticky top-24">
            {selectedLevel !== null ? (
              <div className="animate-fade-in">
                <div className="flex items-center gap-4 mb-6">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ 
                      background: `linear-gradient(135deg, ${structureLevels[selectedLevel].color}30, ${structureLevels[selectedLevel].color}10)`,
                      color: structureLevels[selectedLevel].color 
                    }}
                  >
                    {structureLevels[selectedLevel].icon}
                  </div>
                  <h3 
                    className="font-heading text-2xl font-bold"
                    style={{ color: structureLevels[selectedLevel].color }}
                  >
                    {structureLevels[selectedLevel].name}
                  </h3>
                </div>
                
                <p className="text-body text-lg mb-6 leading-relaxed">
                  {structureLevels[selectedLevel].description}
                </p>
                
                <h4 className="font-heading text-lg font-semibold text-subheading-pink mb-4">
                  Key Features
                </h4>
                
                <div className="space-y-3">
                  {structureLevels[selectedLevel].details.map((detail, idx) => (
                    <div 
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5"
                    >
                      <div 
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: structureLevels[selectedLevel].color }}
                      >
                        <svg className="w-3 h-3 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-white/80 text-sm leading-relaxed">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white/5 flex items-center justify-center">
                  <svg className="w-10 h-10 text-body/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59" />
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold text-subheading-teal mb-2">
                  Click a level to explore
                </h3>
                <p className="text-body text-sm">
                  Select any structure level from the diagram to see detailed information
                </p>
              </div>
            )}
          </div>
        </div>
        
        {/* Quick Reference */}
        <div className="mt-8 card-glass p-6">
          <h3 className="font-heading text-lg font-semibold text-subheading-pink mb-4">
            Quick Reference: Practical Example
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="px-3 py-2 rounded-lg bg-[#889AFE]/20 text-[#889AFE] font-medium">
              Yoonet (Organisation)
            </span>
            <span className="text-body">→</span>
            <span className="px-3 py-2 rounded-lg bg-[#FF6495]/20 text-[#FF6495] font-medium">
              Client Management (Workspace)
            </span>
            <span className="text-body">→</span>
            <span className="px-3 py-2 rounded-lg bg-[#98E9ED]/20 text-[#98E9ED] font-medium">
              Contacts (App)
            </span>
            <span className="text-body">→</span>
            <span className="px-3 py-2 rounded-lg bg-[#FFB86C]/20 text-[#FFB86C] font-medium">
              John Smith (Item)
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
