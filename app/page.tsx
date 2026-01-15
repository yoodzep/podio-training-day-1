'use client'

import SlideIntroduction from '@/components/slides/SlideIntroduction'
import SlideStructure from '@/components/slides/SlideStructure'
import SlideSettings from '@/components/slides/SlideSettings'
import SlideCreatingApp from '@/components/slides/SlideCreatingApp'
import SlideAddingFields from '@/components/slides/SlideAddingFields'
import SlideActivity from '@/components/slides/SlideActivity'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      
      {/* Background decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#889AFE]/20 rounded-full blur-[128px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#FF6495]/20 rounded-full blur-[128px] animate-pulse-slow animate-float-delayed" />
        <div className="absolute top-3/4 left-1/3 w-64 h-64 bg-[#98E9ED]/15 rounded-full blur-[100px] animate-float" />
      </div>
      
      <section id="introduction">
        <SlideIntroduction />
      </section>
      
      <section id="structure">
        <SlideStructure />
      </section>
      
      <section id="settings">
        <SlideSettings />
      </section>
      
      <section id="creating-app">
        <SlideCreatingApp />
      </section>
      
      <section id="adding-fields">
        <SlideAddingFields />
      </section>
      
      <section id="activity">
        <SlideActivity />
      </section>
    </main>
  )
}
