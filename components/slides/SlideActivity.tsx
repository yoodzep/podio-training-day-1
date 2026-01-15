'use client'

import { useState } from 'react'

interface FieldRequirement {
  label: string
  recommendedField: string
  fieldType: string
  settings: string[]
  notes?: string
}

const formRequirements: FieldRequirement[] = [
  {
    label: 'Full Name',
    recommendedField: 'Full Name',
    fieldType: 'Text Field (Single Line)',
    settings: ['Required: Yes', 'Type: Single line', 'Placeholder: Enter full name'],
    notes: 'This can also be achieved using a Calculation field if combining First + Last name',
  },
  {
    label: 'First Name',
    recommendedField: 'First Name',
    fieldType: 'Text Field (Single Line)',
    settings: ['Required: Yes', 'Type: Single line', 'Placeholder: Enter first name'],
  },
  {
    label: 'Last Name',
    recommendedField: 'Last Name',
    fieldType: 'Text Field (Single Line)',
    settings: ['Required: Yes', 'Type: Single line', 'Placeholder: Enter last name'],
  },
  {
    label: 'Address',
    recommendedField: 'Address',
    fieldType: 'Location/Map Field OR Text Field (Multi-line)',
    settings: ['Required: Optional', 'Enable map preview (if Location field)', 'Multi-line for full address'],
    notes: 'Location field provides Google Maps integration; Text field is simpler for basic address storage',
  },
  {
    label: 'Phone Number',
    recommendedField: 'Phone Number',
    fieldType: 'Phone Field',
    settings: ['Type: Work/Home', 'Multiple numbers: Optional', 'Required: Optional'],
    notes: 'Use Phone field type for proper formatting and click-to-call functionality',
  },
  {
    label: 'Mobile Number',
    recommendedField: 'Mobile Number',
    fieldType: 'Phone Field',
    settings: ['Type: Mobile', 'Multiple numbers: No', 'Required: Optional'],
    notes: 'Separate from Phone Number for clear distinction between landline and mobile',
  },
  {
    label: 'Email Address',
    recommendedField: 'Email',
    fieldType: 'Email Field',
    settings: ['Type: Work/Personal', 'Multiple emails: Optional', 'Required: Yes'],
    notes: 'Email field provides validation and click-to-email functionality',
  },
  {
    label: 'Date of Birth',
    recommendedField: 'Date of Birth',
    fieldType: 'Date Field',
    settings: ['Date only (no time)', 'End date: No', 'Required: Optional'],
    notes: 'Date field provides a date picker for consistent date formatting',
  },
  {
    label: 'Gender',
    recommendedField: 'Gender',
    fieldType: 'Category Field (Single Select)',
    settings: ['Options: Male, Female, Non-binary, Prefer not to say', 'Single select', 'Required: Optional'],
    notes: 'Category field ensures consistent data entry with predefined options',
  },
  {
    label: 'Internal Notes',
    recommendedField: 'Internal Notes',
    fieldType: 'Text Field (Multi-line)',
    settings: ['Type: Multi-line', 'Required: No', 'Hidden from external views (optional)'],
    notes: 'Multi-line text allows for detailed notes; consider hiding in public webforms',
  },
  {
    label: 'Stage',
    recommendedField: 'Stage',
    fieldType: 'Category Field (Single Select)',
    settings: [
      'Options: New, Send Acknowledgement Email, Confirmed, PDF Created, Send PDF, Archived',
      'Single select only',
      'Default: New',
      'Colours: Assign different colours for visual workflow',
    ],
    notes: 'This is perfect for tracking workflow stages—use colours to visually distinguish each stage',
  },
]

const stageOptions = [
  { name: 'New', colour: '#889AFE', description: 'Initial stage when contact is created' },
  { name: 'Send Acknowledgement Email', colour: '#FF6495', description: 'Ready to send welcome/acknowledgement' },
  { name: 'Confirmed', colour: '#98E9ED', description: 'Contact has been confirmed/verified' },
  { name: 'PDF Created', colour: '#FFB86C', description: 'PDF documentation has been generated' },
  { name: 'Send PDF', colour: '#50FA7B', description: 'Ready to send PDF to contact' },
  { name: 'Archived', colour: '#6B7097', description: 'Contact record archived/completed' },
]

export default function SlideActivity() {
  const [selectedField, setSelectedField] = useState<number | null>(null)
  const [showStages, setShowStages] = useState(false)

  return (
    <div className="slide-container relative min-h-screen pt-20 pb-24">
      {/* Slide Number */}
      <div className="absolute top-24 left-6 md:left-12 lg:left-24">
        <span className="text-xs font-mono text-body/50">06</span>
      </div>
      
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#FF6495]/20 to-[#889AFE]/20 border border-[#FF6495]/30 mb-4">
          <svg className="w-5 h-5 text-[#FF6495]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <span className="text-sm font-semibold text-[#FF6495]">Hands-On Practice</span>
        </div>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-heading mb-4">
          Activity #1
        </h1>
        <p className="text-body text-lg md:text-xl max-w-2xl mx-auto">
          Build your first Podio app with a contact form
        </p>
      </div>
      
      <div className="max-w-6xl mx-auto">
        {/* Instructions Card */}
        <div className="card-glass p-6 md:p-8 glow-purple mb-8">
          <h2 className="font-heading text-2xl font-bold text-subheading-pink mb-4">
            📋 Activity Instructions
          </h2>
          <div className="space-y-4 text-white/80">
            <p className="leading-relaxed">
              Create a basic contact form in Podio using the correct fields for each piece of information. 
              This activity will help you practice selecting appropriate field types and configuring their settings.
            </p>
            <div className="p-4 rounded-xl bg-[#889AFE]/10 border border-[#889AFE]/20">
              <h3 className="font-heading font-semibold text-[#889AFE] mb-2">
                🎯 Your Task
              </h3>
              <ol className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#889AFE]">1.</span>
                  <span>Create a new app called "Contacts" (or similar name)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#889AFE]">2.</span>
                  <span>Add all the required fields listed below with correct field types</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#889AFE]">3.</span>
                  <span>Configure field settings as recommended</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#889AFE]">4.</span>
                  <span>Create a test entry to verify everything works</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#889AFE]">5.</span>
                  <span className="font-semibold text-[#FF6495]">Take a screenshot of your completed app and send it to me!</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
        
        {/* Field Requirements */}
        <div className="card-glass p-6 md:p-8 mb-8">
          <h2 className="font-heading text-xl font-bold text-subheading-teal mb-6">
            Required Fields ({formRequirements.length})
          </h2>
          
          <div className="space-y-3">
            {formRequirements.map((field, index) => (
              <div 
                key={index}
                className={`rounded-xl border transition-all duration-300 ${
                  selectedField === index
                    ? 'border-[#98E9ED]/50 bg-[#98E9ED]/5'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setSelectedField(selectedField === index ? null : index)}
                  className="w-full p-4 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#889AFE]/20 to-[#FF6495]/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-[#889AFE]">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-white">
                        {field.label}
                      </h3>
                      <p className="text-body text-sm">
                        {field.fieldType}
                      </p>
                    </div>
                  </div>
                  <svg 
                    className={`w-5 h-5 text-body transition-transform duration-300 ${
                      selectedField === index ? 'rotate-180' : ''
                    }`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {selectedField === index && (
                  <div className="px-4 pb-4 animate-fade-in">
                    <div className="ml-14 pl-4 border-l-2 border-[#98E9ED]/30">
                      <div className="mb-3">
                        <h4 className="text-xs font-semibold text-subheading-pink uppercase tracking-wider mb-2">
                          Recommended Settings
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {field.settings.map((setting, idx) => (
                            <span 
                              key={idx}
                              className="px-2 py-1 rounded-lg bg-white/5 text-white/70 text-xs border border-white/10"
                            >
                              {setting}
                            </span>
                          ))}
                        </div>
                      </div>
                      {field.notes && (
                        <div className="p-3 rounded-lg bg-[#FF6495]/10 border border-[#FF6495]/20">
                          <p className="text-body text-xs">
                            <span className="font-semibold text-[#FF6495]">💡 Note:</span> {field.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Stage Options Detail */}
        <div className="card-glass p-6 md:p-8">
          <button
            onClick={() => setShowStages(!showStages)}
            className="w-full flex items-center justify-between mb-4"
          >
            <h2 className="font-heading text-xl font-bold text-subheading-pink">
              Stage Field Options (Detailed)
            </h2>
            <svg 
              className={`w-5 h-5 text-body transition-transform duration-300 ${showStages ? 'rotate-180' : ''}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {showStages && (
            <div className="animate-fade-in">
              <p className="text-body text-sm mb-4">
                Configure these exact options in your Category field for the Stage:
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {stageOptions.map((stage, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: stage.colour }}
                      />
                      <span className="font-heading font-semibold text-white text-sm">
                        {stage.name}
                      </span>
                    </div>
                    <p className="text-body text-xs">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Submit Reminder */}
        <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[#FF6495] to-[#889AFE] text-center">
          <h3 className="font-heading text-xl font-bold text-white mb-2">
            📸 Don't Forget!
          </h3>
          <p className="text-white/90">
            Once you've completed your app, take a screenshot and send it to me for review.
            Make sure all fields are visible in the screenshot!
          </p>
        </div>
      </div>
    </div>
  )
}
