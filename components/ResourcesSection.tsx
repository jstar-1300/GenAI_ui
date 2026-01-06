'use client'

import { motion } from 'framer-motion'
import { 
  Home, 
  Heart, 
  Truck, 
  Phone, 
  MapPin, 
  Clock, 
  Users, 
  CheckCircle,
  ArrowRight 
} from 'lucide-react'

const resources = [
  {
    id: 1,
    name: 'Community Shelter A',
    type: 'Emergency Shelter',
    icon: Home,
    status: 'open',
    capacity: '85%',
    address: '123 Main Street, Downtown',
    distance: '0.8 miles',
    amenities: ['Food', 'Medical', 'WiFi', 'Pets OK'],
    color: 'from-emerald-500 to-green-500',
  },
  {
    id: 2,
    name: 'Red Cross Station',
    type: 'Medical Aid',
    icon: Heart,
    status: 'open',
    capacity: '60%',
    address: '456 Oak Avenue',
    distance: '1.2 miles',
    amenities: ['First Aid', 'Medications', 'Counseling'],
    color: 'from-red-500 to-rose-500',
  },
  {
    id: 3,
    name: 'Supply Distribution',
    type: 'Resource Center',
    icon: Truck,
    status: 'open',
    capacity: '40%',
    address: '789 Commerce Blvd',
    distance: '2.1 miles',
    amenities: ['Water', 'Food', 'Clothing', 'Supplies'],
    color: 'from-blue-500 to-indigo-500',
  },
  {
    id: 4,
    name: 'Emergency Hotline',
    type: '24/7 Support',
    icon: Phone,
    status: 'active',
    capacity: 'N/A',
    address: 'Call: 1-800-DISASTER',
    distance: 'Instant',
    amenities: ['Multi-language', 'Crisis Support', 'Coordination'],
    color: 'from-amber-500 to-orange-500',
  },
]

const emergencyNumbers = [
  { name: 'Emergency Services', number: '911', color: 'bg-red-500' },
  { name: 'Disaster Hotline', number: '1-800-621-3362', color: 'bg-orange-500' },
  { name: 'Crisis Text Line', number: 'Text HOME to 741741', color: 'bg-blue-500' },
]

export default function ResourcesSection() {
  return (
    <section id="resources" className="py-20 lg:py-32 relative bg-slate-950/50">
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-safe-500/30 mb-6">
            <CheckCircle className="w-4 h-4 text-safe-400" />
            <span className="text-sm font-medium text-safe-300">Verified Resources</span>
          </div>
          <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4">
            <span className="text-white">Community </span>
            <span className="gradient-text">Resources</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Find shelters, medical aid, supplies, and support services near you.
          </p>
        </motion.div>

        {/* Emergency Numbers Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 mb-12 border border-danger-500/20"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-danger-500/20 flex items-center justify-center">
                <Phone className="w-6 h-6 text-danger-400" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Emergency Contacts</h3>
                <p className="text-sm text-gray-400">Save these numbers - they could save a life</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {emergencyNumbers.map((item) => (
                <div key={item.name} className="flex items-center gap-2 px-4 py-2 rounded-lg glass">
                  <div className={`w-2 h-2 rounded-full ${item.color}`} />
                  <span className="text-sm text-gray-300">{item.name}:</span>
                  <span className="font-mono text-white font-semibold">{item.number}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 border border-white/5 card-hover group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${resource.color} flex items-center justify-center flex-shrink-0`}>
                  <resource.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-lg font-bold text-white truncate">
                      {resource.name}
                    </h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      resource.status === 'open' 
                        ? 'bg-safe-500/20 text-safe-400' 
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {resource.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">{resource.type}</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{resource.address}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{resource.distance}</span>
                  </div>
                  {resource.capacity !== 'N/A' && (
                    <div className="flex items-center gap-2 text-gray-400">
                      <Users className="w-4 h-4" />
                      <span>Capacity: {resource.capacity}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {resource.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="px-2.5 py-1 rounded-lg bg-white/5 text-xs text-gray-300"
                  >
                    {amenity}
                  </span>
                ))}
              </div>

              <motion.button
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 text-emergency-400 font-medium text-sm group-hover:text-emergency-300 transition-colors"
              >
                Get Directions
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

