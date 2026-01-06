'use client'

import { motion } from 'framer-motion'
import { Shield, Heart, Github, Twitter, Linkedin, Mail } from 'lucide-react'

const footerLinks = {
  Resources: ['Emergency Guides', 'Shelter Map', 'Safety Tips', 'First Aid'],
  Community: ['Volunteer', 'Donate', 'Partner With Us', 'Success Stories'],
  Support: ['Help Center', 'Contact Us', 'Report Issue', 'Accessibility'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
}

export default function Footer() {
  return (
    <footer className="relative py-16 lg:py-24 border-t border-white/5">
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emergency-500 to-danger-500 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold gradient-text">DisasterHub</h3>
                <p className="text-xs text-gray-400">Community Response</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-6 max-w-xs">
              AI-powered emergency coordination platform. Connecting communities, 
              saving lives, and building resilience together.
            </p>
            <div className="flex items-center gap-4">
              {[Twitter, Github, Linkedin, Mail].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-emergency-400 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-sm text-gray-400 hover:text-emergency-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2026 DisasterHub. Built with{' '}
            <Heart className="w-4 h-4 inline text-danger-500" />{' '}
            for communities everywhere.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Powered by</span>
            <a 
              href="https://docs.copilotkit.ai/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-emergency-400 hover:text-emergency-300 transition-colors font-medium"
            >
              CopilotKit
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

