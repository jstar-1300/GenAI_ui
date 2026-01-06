'use client'

import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import AlertsSection from '@/components/AlertsSection'
import ResourcesSection from '@/components/ResourcesSection'
import CommunitySection from '@/components/CommunitySection'
import CoAgentsDemo from '@/components/CoAgentsDemo'
import EmergencyChat from '@/components/EmergencyChat'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-950">
      {/* Background gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emergency-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-danger-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Header />
        <HeroSection />
        <AlertsSection />
        <ResourcesSection />
        <CommunitySection />
        <CoAgentsDemo />
        <Footer />
      </div>

      {/* CopilotKit Emergency Chat */}
      <EmergencyChat />
    </main>
  )
}

