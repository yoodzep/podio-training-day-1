'use client'

import { useState } from 'react'

interface Step {
  number: number
  title: string
  description: string
  details: string[]
  tip?: string
}

const steps: Step[] = [
  {
    number: 1,
    title: 'Navigate to Your Workspace',
    description: 'Start by opening the workspace where you want to create your new app.',
    details: [
      'Log in to your Podio account at podio.com',
      'From the home dashboard, click on "Workspaces" in the left sidebar',
      'Select the workspace where you want to add the new app',
      'If you need a new workspace, click "Create Workspace" first and set it up',
    ],
    tip: 'Choose workspaces logically—group apps by department, project, or client for easier navigation.',
  },
  {
    number: 2,
    title: 'Access the App Builder',
    description: 'Open the app creation interface to start building your custom application.',
    details: [
      'Once inside your workspace, look for the "+ Add App" button in the workspace header',
      'Alternatively, click the "+" icon next to the app list in the sidebar',
      'You\'ll see options: "Create App", "Add from App Market", or "Import Existing App"',
      'Select "Create App" to build from scratch',
    ],
    tip: 'Check the App Market first—someone may have already created an app template similar to what you need!',
  },
  {
    number: 3,
    title: 'Configure Basic App Information',
    description: 'Set up the fundamental details that define your app.',
    details: [
      'Enter a clear, descriptive App Name (e.g., "Client Contacts", "Project Tasks")',
      'Choose an App Icon—select from Podio\'s library or use a relevant emoji',
      'Set the Item Name (singular)—what each record will be called (e.g., "Contact", "Task")',
      'Optionally add a description to help team members understand the app\'s purpose',
    ],
    tip: 'Use consistent naming conventions across your organisation for better searchability.',
  },
  {
    number: 4,
    title: 'Add Your Fields',
    description: 'Define the data structure by adding fields to capture the information you need.',
    details: [
      'Click "Add Field" to open the field selector',
      'Choose from 20+ field types: Text, Number, Date, Category, Relationship, and more',
      'Configure each field\'s settings (required, default values, validation)',
      'Arrange fields in a logical order by dragging and dropping',
      'Group related fields together for better form usability',
    ],
    tip: 'Start with essential fields only—you can always add more later. Too many fields can overwhelm users.',
  },
  {
    number: 5,
    title: 'Configure Field Settings',
    description: 'Fine-tune each field to ensure data consistency and ease of use.',
    details: [
      'Click the gear icon on any field to access its settings',
      'Set field as "Required" if data must always be provided',
      'Add help text to guide users on what information to enter',
      'Configure field-specific options (dropdown choices, date formats, currency, etc.)',
      'Set default values where appropriate to speed up data entry',
    ],
    tip: 'Use the "Hidden" option for internal fields that shouldn\'t appear on the main form.',
  },
  {
    number: 6,
    title: 'Set Up Views',
    description: 'Create different ways to visualise and filter your app data.',
    details: [
      'Navigate to the "Views" section in app settings',
      'Create a default view that shows the most important information',
      'Add filtered views for specific use cases (e.g., "Active Projects", "This Week\'s Tasks")',
      'Configure card view, table view, or calendar view as needed',
      'Set column visibility and sorting options for each view',
    ],
    tip: 'Create team-specific views so everyone sees the information most relevant to them.',
  },
  {
    number: 7,
    title: 'Configure Permissions',
    description: 'Control who can view, edit, and delete items in your app.',
    details: [
      'Go to "Settings" → "Permissions" in your app',
      'Define who can create new items',
      'Set view permissions (all workspace members, specific members, or admins only)',
      'Configure edit and delete permissions based on roles',
      'Consider field-level permissions for sensitive data',
    ],
    tip: 'Start with stricter permissions and loosen them as needed—it\'s easier than the reverse.',
  },
  {
    number: 8,
    title: 'Save and Test Your App',
    description: 'Finalise your app and verify everything works as expected.',
    details: [
      'Click "Save" or "Done" to finalise your app configuration',
      'Create a test item to verify all fields work correctly',
      'Check that required fields enforce data entry',
      'Test views and filters to ensure they display correctly',
      'Invite a team member to test and provide feedback',
    ],
    tip: 'Create sample data before rolling out to the team—this helps identify issues early.',
  },
]

export default function SlideCreatingApp() {
  const [activeStep, setActiveStep] = useState<number>(1)
  const currentStep = steps.find(s => s.number === activeStep)

  return (
    <div className="slide-container relative min-h-screen pt-20">
      {/* Slide Number */}
      <div className="absolute top-24 left-6 md:left-12 lg:left-24">
        <span className="text-xs font-mono text-body/50">04</span>
      </div>
      
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-heading mb-4">
          Creating a Podio App
        </h1>
        <p className="text-body text-lg md:text-xl max-w-2xl mx-auto">
          Step-by-step guide to building your first custom application
        </p>
      </div>
      
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Step Navigation */}
          <div className="lg:col-span-1">
            <div className="card-glass p-4 sticky top-24">
              <h3 className="font-heading text-sm font-semibold text-subheading-pink mb-4 px-2">
                Progress Steps
              </h3>
              <div className="space-y-1">
                {steps.map((step) => (
                  <button
                    key={step.number}
                    onClick={() => setActiveStep(step.number)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 text-left ${
                      activeStep === step.number
                        ? 'bg-gradient-to-r from-[#889AFE]/20 to-[#98E9ED]/20 border border-[#889AFE]/30'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <div 
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-bold transition-all duration-300 ${
                        activeStep === step.number
                          ? 'bg-gradient-to-br from-[#889AFE] to-[#98E9ED] text-slate-950'
                          : activeStep > step.number
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-white/10 text-body'
                      }`}
                    >
                      {activeStep > step.number ? (
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        step.number
                      )}
                    </div>
                    <span className={`text-sm font-medium truncate ${
                      activeStep === step.number ? 'text-white' : 'text-body'
                    }`}>
                      {step.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Step Content */}
          <div className="lg:col-span-2">
            {currentStep && (
              <div className="card-glass p-6 md:p-8 glow-purple animate-fade-in">
                {/* Step Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#889AFE] to-[#FF6495] flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-white">{currentStep.number}</span>
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-2">
                      {currentStep.title}
                    </h2>
                    <p className="text-body text-lg">
                      {currentStep.description}
                    </p>
                  </div>
                </div>
                
                {/* Step Details */}
                <div className="mb-6">
                  <h3 className="font-heading text-sm font-semibold text-subheading-teal uppercase tracking-wider mb-4">
                    How to do it
                  </h3>
                  <div className="space-y-3">
                    {currentStep.details.map((detail, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#98E9ED]/30 transition-all duration-300"
                      >
                        <div className="w-6 h-6 rounded-full bg-[#98E9ED]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-[#98E9ED]">{String.fromCharCode(97 + index)}</span>
                        </div>
                        <p className="text-white/80 text-sm leading-relaxed">{detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Pro Tip */}
                {currentStep.tip && (
                  <div className="p-4 rounded-xl bg-gradient-to-r from-[#FF6495]/10 to-[#889AFE]/10 border border-[#FF6495]/20">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#FF6495]/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-[#FF6495]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-subheading-pink text-sm mb-1">
                          💡 Pro Tip
                        </h4>
                        <p className="text-body text-sm leading-relaxed">
                          {currentStep.tip}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                  <button
                    onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
                    disabled={activeStep === 1}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      activeStep === 1
                        ? 'text-body/50 cursor-not-allowed'
                        : 'text-body hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Previous
                  </button>
                  
                  <span className="text-body text-sm">
                    Step {activeStep} of {steps.length}
                  </span>
                  
                  <button
                    onClick={() => setActiveStep(Math.min(steps.length, activeStep + 1))}
                    disabled={activeStep === steps.length}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      activeStep === steps.length
                        ? 'text-body/50 cursor-not-allowed'
                        : 'bg-gradient-to-r from-[#889AFE] to-[#98E9ED] text-slate-950 font-medium hover:shadow-lg'
                    }`}
                  >
                    Next
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
