'use client'

import { useState } from 'react'

interface FieldType {
  id: string
  name: string
  icon: React.ReactNode
  description: string
  useCases: string[]
  settings: string[]
  tips?: string
}

const fieldTypes: FieldType[] = [
  {
    id: 'text',
    name: 'Text Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
      </svg>
    ),
    description: 'Single or multi-line text input for capturing text-based information.',
    useCases: ['Names', 'Addresses', 'Descriptions', 'Notes', 'URLs', 'Any freeform text'],
    settings: ['Single line vs Multi-line', 'Character limit', 'Placeholder text', 'Required field', 'Default value'],
    tips: 'Use single-line for short inputs like names, multi-line for longer content like descriptions or notes.',
  },
  {
    id: 'number',
    name: 'Number Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5l-3.9 19.5m-2.1-19.5l-3.9 19.5" />
      </svg>
    ),
    description: 'Numeric input for quantities, measurements, or any numerical data.',
    useCases: ['Quantities', 'Measurements', 'Scores', 'Counts', 'IDs', 'Percentages'],
    settings: ['Decimal places (0-4)', 'Minimum value', 'Maximum value', 'Thousand separator', 'Required field'],
    tips: 'Set appropriate decimal places—0 for whole numbers like quantities, 2 for currency-like values.',
  },
  {
    id: 'money',
    name: 'Money Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    description: 'Currency input with automatic formatting and currency symbol display.',
    useCases: ['Prices', 'Costs', 'Budgets', 'Invoices', 'Salaries', 'Project values'],
    settings: ['Currency type (AUD, USD, EUR, GBP, NZD, PHP, etc.)', 'Decimal places', 'Required field', 'Default value'],
    tips: 'Set the correct currency for your region—AUD for Australian dollars, NZD for New Zealand dollars, PHP for Philippine pesos.',
  },
  {
    id: 'date',
    name: 'Date Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
    description: 'Date or date-time picker for scheduling and tracking time-based data.',
    useCases: ['Due dates', 'Birthdays', 'Start/end dates', 'Appointments', 'Deadlines', 'Event dates'],
    settings: ['Date only vs Date + Time', 'End date option', 'Time format (12h/24h)', 'Default to today', 'Required field'],
    tips: 'Enable "End date" for events or projects with duration. Use date+time for appointments.',
  },
  {
    id: 'category',
    name: 'Category Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
      </svg>
    ),
    description: 'Dropdown or multi-select options for predefined choices.',
    useCases: ['Status', 'Priority', 'Type', 'Department', 'Stage', 'Tags', 'Classifications'],
    settings: ['Single select vs Multiple select', 'Option labels', 'Option colours', 'Default selection', 'Allow new options'],
    tips: 'Use colours strategically—red for urgent, green for complete, yellow for pending.',
  },
  {
    id: 'contact',
    name: 'Contact Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    description: 'Link to Podio users or external contacts for assignment and collaboration.',
    useCases: ['Assigned to', 'Owner', 'Team members', 'Created by', 'Point of contact', 'Manager'],
    settings: ['Workspace members only vs All contacts', 'Single vs Multiple contacts', 'Required field'],
    tips: 'Use for task assignment and accountability—linked contacts receive notifications.',
  },
  {
    id: 'phone',
    name: 'Phone Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    description: 'Phone number input with formatting and type classification.',
    useCases: ['Mobile numbers', 'Office phones', 'Fax numbers', 'Emergency contacts', 'Client phone'],
    settings: ['Phone type (Work, Home, Mobile, Fax)', 'Multiple numbers allowed', 'Required field'],
    tips: 'Enable multiple phone numbers to store work, mobile, and home numbers in one field.',
  },
  {
    id: 'email',
    name: 'Email Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    description: 'Email address input with validation and click-to-email functionality.',
    useCases: ['Contact email', 'Work email', 'Personal email', 'Billing email', 'Support contact'],
    settings: ['Email type (Work, Home, Other)', 'Multiple emails allowed', 'Required field'],
    tips: 'Clicking an email in Podio opens your default email client with the address pre-filled.',
  },
  {
    id: 'relationship',
    name: 'Relationship/App Reference',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
    description: 'Create connections between items in different apps.',
    useCases: ['Link projects to clients', 'Connect tasks to projects', 'Associate invoices with contacts', 'Parent-child relationships'],
    settings: ['Reference app selection', 'Single vs Multiple references', 'Two-way relationship', 'Required field'],
    tips: 'Two-way relationships automatically show linked items in both apps—powerful for data modelling.',
  },
  {
    id: 'image',
    name: 'Image Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
    description: 'Image upload field for photos, logos, and visual content.',
    useCases: ['Profile photos', 'Product images', 'Logos', 'Screenshots', 'Documentation images'],
    settings: ['Single vs Multiple images', 'File size limit', 'Required field'],
    tips: 'Images display as thumbnails in list view—great for visual identification of items.',
  },
  {
    id: 'file',
    name: 'File Attachment',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
      </svg>
    ),
    description: 'Attach documents, spreadsheets, PDFs, and other files to items.',
    useCases: ['Contracts', 'Proposals', 'Reports', 'Invoices', 'Supporting documents', 'Any file type'],
    settings: ['Multiple files allowed', 'File type restrictions', 'Required field'],
    tips: 'Files are stored in Podio and can be previewed without downloading for common formats.',
  },
  {
    id: 'calculation',
    name: 'Calculation Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V13.5zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V18zm2.498-6.75h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V13.5zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V18zm2.504-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V18zm2.498-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zM8.25 6h7.5v2.25h-7.5V6zM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0012 2.25z" />
      </svg>
    ),
    description: 'Automatically calculate values based on formulas using other fields.',
    useCases: ['Totals', 'Profit margins', 'Age calculation', 'Days until deadline', 'Tax calculations', 'Discounts'],
    settings: ['Formula builder', 'Number format', 'Decimal places', 'Reference other fields'],
    tips: 'Use calculation fields to automate math—total = quantity × price, profit = revenue - cost.',
  },
  {
    id: 'location',
    name: 'Location/Map Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    description: 'Capture addresses with Google Maps integration for visual location display.',
    useCases: ['Office addresses', 'Client locations', 'Event venues', 'Delivery addresses', 'Property listings'],
    settings: ['Address search', 'Map display', 'Street view', 'Required field'],
    tips: 'Location fields enable map views and can be used for route planning in calendar views.',
  },
  {
    id: 'progress',
    name: 'Progress Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    description: 'Visual progress bar showing percentage completion.',
    useCases: ['Project completion', 'Task progress', 'Goal tracking', 'Learning progress', 'Onboarding stages'],
    settings: ['Manual entry vs Calculated', 'Colour thresholds', 'Required field'],
    tips: 'Combine with calculation fields to auto-calculate progress based on completed subtasks.',
  },
  {
    id: 'duration',
    name: 'Duration Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    description: 'Track time duration in hours and minutes.',
    useCases: ['Time tracking', 'Meeting length', 'Project hours', 'Estimated time', 'Billable hours'],
    settings: ['Display format (hours:minutes)', 'Required field', 'Default duration'],
    tips: 'Perfect for time tracking and billing—can be summed in reports for total hours.',
  },
  {
    id: 'link',
    name: 'Link/Embed Field',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
    description: 'Store URLs with automatic link preview and embedding.',
    useCases: ['Website links', 'Video embeds', 'Document links', 'Social media profiles', 'Reference URLs'],
    settings: ['Link preview enabled', 'Multiple links allowed', 'Required field'],
    tips: 'YouTube and Vimeo links automatically embed playable videos in the item view.',
  },
]

const howToAddSteps = [
  'Open your app in edit mode by clicking the wrench icon',
  'Click "+ Add new field" button',
  'Select the field type from the dropdown menu',
  'Enter a clear, descriptive field name',
  'Configure field-specific settings (required, default values, etc.)',
  'Drag to reorder if needed',
  'Save your changes',
]

export default function SlideAddingFields() {
  const [selectedField, setSelectedField] = useState<string | null>('text')
  const [showHowTo, setShowHowTo] = useState(false)
  
  const currentField = fieldTypes.find(f => f.id === selectedField)

  return (
    <div className="slide-container relative min-h-screen pt-20">
      {/* Slide Number */}
      <div className="absolute top-24 left-6 md:left-12 lg:left-24">
        <span className="text-xs font-mono text-body/50">05</span>
      </div>
      
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-heading mb-4">
          Adding Fields
        </h1>
        <p className="text-body text-lg md:text-xl max-w-2xl mx-auto">
          Understanding field types, their uses, and configuration options
        </p>
      </div>
      
      {/* How to Add Toggle */}
      <div className="max-w-6xl mx-auto mb-6">
        <button
          onClick={() => setShowHowTo(!showHowTo)}
          className="w-full card-glass p-4 flex items-center justify-between hover:border-[#98E9ED]/30 transition-all duration-300"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#98E9ED]/20 to-[#889AFE]/20 flex items-center justify-center text-[#98E9ED]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </div>
            <span className="font-heading font-semibold text-white">How to Add Fields</span>
          </div>
          <svg 
            className={`w-5 h-5 text-body transition-transform duration-300 ${showHowTo ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {showHowTo && (
          <div className="mt-4 card-glass p-6 animate-fade-in">
            <div className="grid md:grid-cols-2 gap-4">
              {howToAddSteps.map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#889AFE] to-[#98E9ED] flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-bold text-slate-950">{index + 1}</span>
                  </div>
                  <p className="text-white/80 text-sm">{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Field Type List */}
          <div className="lg:col-span-1">
            <div className="card-glass p-4 sticky top-24 max-h-[70vh] overflow-y-auto">
              <h3 className="font-heading text-sm font-semibold text-subheading-pink mb-4 px-2">
                Field Types ({fieldTypes.length})
              </h3>
              <div className="space-y-1">
                {fieldTypes.map((field) => (
                  <button
                    key={field.id}
                    onClick={() => setSelectedField(field.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 text-left ${
                      selectedField === field.id
                        ? 'bg-gradient-to-r from-[#889AFE]/20 to-[#FF6495]/20 border border-[#889AFE]/30'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    <div 
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        selectedField === field.id
                          ? 'bg-[#889AFE]/30 text-[#889AFE]'
                          : 'bg-white/10 text-body'
                      }`}
                    >
                      {field.icon}
                    </div>
                    <span className={`text-sm font-medium ${
                      selectedField === field.id ? 'text-white' : 'text-body'
                    }`}>
                      {field.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Field Details */}
          <div className="lg:col-span-2">
            {currentField && (
              <div className="card-glass p-6 md:p-8 glow-pink animate-fade-in">
                {/* Field Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6495]/20 to-[#889AFE]/20 flex items-center justify-center text-[#FF6495]">
                    {currentField.icon}
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-subheading-pink mb-1">
                      {currentField.name}
                    </h2>
                    <p className="text-body">
                      {currentField.description}
                    </p>
                  </div>
                </div>
                
                {/* Use Cases */}
                <div className="mb-6">
                  <h3 className="font-heading text-sm font-semibold text-subheading-teal uppercase tracking-wider mb-3">
                    Common Use Cases
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {currentField.useCases.map((useCase, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1.5 rounded-lg bg-[#98E9ED]/10 text-[#98E9ED] text-sm border border-[#98E9ED]/20"
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Settings */}
                <div className="mb-6">
                  <h3 className="font-heading text-sm font-semibold text-subheading-teal uppercase tracking-wider mb-3">
                    Available Settings
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {currentField.settings.map((setting, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5"
                      >
                        <svg className="w-4 h-4 text-[#889AFE]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-white/80 text-sm">{setting}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Pro Tip */}
                {currentField.tips && (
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
                          {currentField.tips}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
