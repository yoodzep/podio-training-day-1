'use client'

import { useState } from 'react'

interface SettingCategory {
  id: string
  title: string
  icon: React.ReactNode
  settings: {
    name: string
    description: string
    options?: string[]
  }[]
}

const settingCategories: SettingCategory[] = [
  {
    id: 'account',
    title: 'Account Settings',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    settings: [
      {
        name: 'Profile Information',
        description: 'Update your name, profile picture, job title, and contact details visible to other Podio users.',
        options: ['Display name', 'Profile photo', 'Job title', 'Phone number', 'Location'],
      },
      {
        name: 'Email & Password',
        description: 'Manage your login credentials and email address associated with your Podio account.',
        options: ['Change email', 'Update password', 'Two-factor authentication'],
      },
      {
        name: 'Linked Accounts',
        description: 'Connect external accounts like Google, Microsoft, or social media for easier login.',
        options: ['Google account', 'Microsoft account', 'LinkedIn', 'Facebook'],
      },
      {
        name: 'Language & Region',
        description: 'Set your preferred language, timezone, and date/time format for the Podio interface.',
        options: ['Interface language', 'Timezone', 'Date format', 'Time format'],
      },
    ],
  },
  {
    id: 'notifications',
    title: 'Notification Settings',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
      </svg>
    ),
    settings: [
      {
        name: 'Email Notifications',
        description: 'Control which activities trigger email notifications to your inbox.',
        options: ['Comments on your items', 'Task assignments', 'Mentions', 'Status changes', 'Daily digest'],
      },
      {
        name: 'Push Notifications',
        description: 'Manage mobile and desktop push notifications for real-time alerts.',
        options: ['Enable/disable push', 'Quiet hours', 'Priority notifications only'],
      },
      {
        name: 'Workspace Notifications',
        description: 'Set notification preferences for each workspace individually.',
        options: ['All activity', 'Mentions only', 'Nothing', 'Custom rules'],
      },
      {
        name: 'Reminder Settings',
        description: 'Configure how and when you receive reminders for tasks and deadlines.',
        options: ['Email reminders', 'Pop-up reminders', 'Lead time for reminders'],
      },
    ],
  },
  {
    id: 'workspace',
    title: 'Workspace Settings',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25z" />
      </svg>
    ),
    settings: [
      {
        name: 'Workspace Name & Description',
        description: 'Edit the workspace title and add a description to help members understand its purpose.',
      },
      {
        name: 'Privacy Settings',
        description: 'Control who can see and access the workspace—open to all or invite-only.',
        options: ['Open (all org members)', 'Closed (invite only)', 'Secret (hidden from directory)'],
      },
      {
        name: 'Member Management',
        description: 'Add, remove, and manage member roles within the workspace.',
        options: ['Invite members', 'Remove members', 'Set admin roles', 'Guest access'],
      },
      {
        name: 'Default App Settings',
        description: 'Set which apps appear by default and configure workspace-level app permissions.',
      },
    ],
  },
  {
    id: 'app',
    title: 'App Settings',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
      </svg>
    ),
    settings: [
      {
        name: 'App Configuration',
        description: 'Modify the app name, icon, and basic setup options.',
        options: ['App name', 'App icon', 'App description', 'Item naming convention'],
      },
      {
        name: 'Field Management',
        description: 'Add, edit, remove, and reorder fields within your app.',
        options: ['Add new fields', 'Edit field settings', 'Reorder fields', 'Delete fields'],
      },
      {
        name: 'Views & Filters',
        description: 'Create and manage different views to display items in various formats.',
        options: ['List view', 'Card view', 'Calendar view', 'Saved filters', 'Default view'],
      },
      {
        name: 'Workflows & Automation',
        description: 'Set up automated actions triggered by item changes or schedules.',
        options: ['Create workflow', 'Edit triggers', 'Configure actions', 'Enable/disable'],
      },
      {
        name: 'App Permissions',
        description: 'Control who can view, edit, or delete items within the app.',
        options: ['View permissions', 'Edit permissions', 'Delete permissions', 'Field-level access'],
      },
    ],
  },
  {
    id: 'organisation',
    title: 'Organisation Settings',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
    settings: [
      {
        name: 'Organisation Profile',
        description: 'Update the organisation name, logo, and description visible to all members.',
        options: ['Organisation name', 'Logo', 'Description', 'Website URL'],
      },
      {
        name: 'User Management',
        description: 'Invite new members, manage existing users, and control organisation-wide roles.',
        options: ['Invite users', 'Deactivate users', 'Assign admin roles', 'View user activity'],
      },
      {
        name: 'Billing & Subscription',
        description: 'Manage your Podio plan, payment methods, and billing history.',
        options: ['Current plan', 'Upgrade/downgrade', 'Payment methods', 'Billing history', 'Invoices'],
      },
      {
        name: 'Security Settings',
        description: 'Configure organisation-wide security policies and compliance settings.',
        options: ['Password policies', 'Two-factor enforcement', 'Session timeout', 'IP restrictions'],
      },
      {
        name: 'Integrations',
        description: 'Connect third-party services and manage API access for your organisation.',
        options: ['Connected apps', 'API keys', 'Zapier integration', 'Webhook settings'],
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy & Security',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    settings: [
      {
        name: 'Two-Factor Authentication',
        description: 'Add an extra layer of security by requiring a second form of verification.',
        options: ['Enable 2FA', 'Authenticator app', 'SMS backup', 'Recovery codes'],
      },
      {
        name: 'Session Management',
        description: 'View and manage active sessions across devices.',
        options: ['View active sessions', 'Sign out other devices', 'Session history'],
      },
      {
        name: 'Data Export',
        description: 'Export your data from Podio for backup or migration purposes.',
        options: ['Export workspace data', 'Export app data', 'Full account export'],
      },
      {
        name: 'Privacy Controls',
        description: 'Manage your profile visibility and data sharing preferences.',
        options: ['Profile visibility', 'Activity visibility', 'Search visibility'],
      },
    ],
  },
]

export default function SlideSettings() {
  const [activeCategory, setActiveCategory] = useState<string>('account')
  const [expandedSetting, setExpandedSetting] = useState<string | null>(null)
  
  const currentCategory = settingCategories.find(c => c.id === activeCategory)

  return (
    <div className="slide-container relative min-h-screen pt-20">
      {/* Slide Number */}
      <div className="absolute top-24 left-6 md:left-12 lg:left-24">
        <span className="text-xs font-mono text-body/50">03</span>
      </div>
      
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-heading mb-4">
          Podio Settings
        </h1>
        <p className="text-body text-lg md:text-xl max-w-2xl mx-auto">
          Complete guide to configuring your Podio experience
        </p>
      </div>
      
      <div className="max-w-6xl mx-auto">
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {settingCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id)
                setExpandedSetting(null)
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-[#889AFE] to-[#98E9ED] text-slate-950 shadow-lg'
                  : 'bg-white/5 text-body hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {category.icon}
              <span className="hidden sm:inline">{category.title}</span>
            </button>
          ))}
        </div>
        
        {/* Settings Content */}
        {currentCategory && (
          <div className="card-glass p-6 md:p-8 glow-teal">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#98E9ED]/20 to-[#889AFE]/20 flex items-center justify-center text-[#98E9ED]">
                {currentCategory.icon}
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold text-subheading-teal">
                  {currentCategory.title}
                </h2>
                <p className="text-body text-sm">
                  {currentCategory.settings.length} configurable options
                </p>
              </div>
            </div>
            
            {/* Settings List */}
            <div className="space-y-3">
              {currentCategory.settings.map((setting, index) => (
                <div
                  key={setting.name}
                  className={`rounded-xl border transition-all duration-300 ${
                    expandedSetting === setting.name
                      ? 'border-[#98E9ED]/50 bg-[#98E9ED]/5'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <button
                    onClick={() => setExpandedSetting(
                      expandedSetting === setting.name ? null : setting.name
                    )}
                    className="w-full p-4 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#889AFE]/30 to-[#FF6495]/30 flex items-center justify-center">
                        <span className="text-sm font-bold text-white">{index + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-white">
                          {setting.name}
                        </h3>
                        <p className="text-body text-sm mt-0.5 line-clamp-1">
                          {setting.description}
                        </p>
                      </div>
                    </div>
                    <svg 
                      className={`w-5 h-5 text-body transition-transform duration-300 flex-shrink-0 ${
                        expandedSetting === setting.name ? 'rotate-180' : ''
                      }`}
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Expanded Content */}
                  {expandedSetting === setting.name && (
                    <div className="px-4 pb-4 pt-0 animate-fade-in">
                      <div className="ml-12 pl-4 border-l-2 border-[#98E9ED]/30">
                        <p className="text-white/80 text-sm mb-4 leading-relaxed">
                          {setting.description}
                        </p>
                        {setting.options && (
                          <div>
                            <h4 className="text-subheading-pink text-xs font-semibold uppercase tracking-wider mb-2">
                              Available Options
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {setting.options.map((option) => (
                                <span 
                                  key={option}
                                  className="px-3 py-1.5 rounded-lg bg-white/5 text-body text-xs border border-white/10"
                                >
                                  {option}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Pro Tip */}
        <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#FF6495]/10 to-[#889AFE]/10 border border-[#FF6495]/20">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#FF6495]/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-[#FF6495]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-heading font-semibold text-subheading-pink text-sm mb-1">
                Pro Tip
              </h4>
              <p className="text-body text-sm">
                Settings can be accessed by clicking the wrench icon (⚙️) in the top navigation bar or by navigating to 
                the specific workspace/app and clicking "Settings" in the menu. Organisation settings require admin privileges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
