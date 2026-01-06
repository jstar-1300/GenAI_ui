'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Flame, CloudRain, Wind, Clock, MapPin, ChevronRight } from 'lucide-react'

const alerts = [
  {
    id: 1,
    type: 'Wildfire',
    severity: 'critical',
    icon: Flame,
    location: 'Northern District',
    distance: '12 miles away',
    time: '2 hours ago',
    description: 'Active wildfire spreading southeast. Evacuation order in effect for zones A-C.',
    color: 'from-red-500 to-orange-500',
    borderColor: 'border-red-500/30',
    bgColor: 'bg-red-500/10',
  },
  {
    id: 2,
    type: 'Flash Flood',
    severity: 'high',
    icon: CloudRain,
    location: 'River Valley',
    distance: '5 miles away',
    time: '45 min ago',
    description: 'Flash flood warning. Avoid low-lying areas and do not cross flooded roads.',
    color: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500/30',
    bgColor: 'bg-blue-500/10',
  },
  {
    id: 3,
    type: 'Severe Storm',
    severity: 'moderate',
    icon: Wind,
    location: 'Coastal Region',
    distance: '28 miles away',
    time: '1 hour ago',
    description: 'Severe thunderstorm with damaging winds expected. Seek shelter immediately.',
    color: 'from-purple-500 to-indigo-500',
    borderColor: 'border-purple-500/30',
    bgColor: 'bg-purple-500/10',
  },
]

const severityStyles = {
  critical: {
    badge: 'bg-red-500/20 text-red-400 border-red-500/30',
    indicator: 'bg-red-500',
  },
  high: {
    badge: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    indicator: 'bg-orange-500',
  },
  moderate: {
    badge: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    indicator: 'bg-yellow-500',
  },
}

export default function AlertsSection() {
  return (
    <section id="alerts" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-danger-500/30 mb-6">
            <AlertTriangle className="w-4 h-4 text-danger-400" />
            <span className="text-sm font-medium text-danger-300">Live Emergency Alerts</span>
          </div>
          <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4">
            <span className="text-white">Active </span>
            <span className="gradient-text">Disaster Alerts</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Real-time emergency notifications for your area. Stay informed and stay safe.
          </p>
        </motion.div>

        {/* Alerts Grid */}
        <div className="grid gap-6">
          {alerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              className={`glass rounded-2xl p-6 lg:p-8 border ${alert.borderColor} card-hover relative overflow-hidden group`}
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${alert.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
              
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-6">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl ${alert.bgColor} flex items-center justify-center flex-shrink-0`}>
                  <alert.icon className={`w-8 h-8`} style={{ color: alert.color.includes('red') ? '#ef4444' : alert.color.includes('blue') ? '#3b82f6' : '#a855f7' }} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-display text-xl lg:text-2xl font-bold text-white">
                      {alert.type}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase border ${severityStyles[alert.severity as keyof typeof severityStyles].badge}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-4">{alert.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      <span>{alert.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-600">•</span>
                      <span>{alert.distance}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>{alert.time}</span>
                    </div>
                  </div>
                </div>

                {/* Action */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-white font-medium hover:border-emergency-500/50 transition-colors flex-shrink-0"
                >
                  View Details
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Severity indicator line */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${alert.color}`} />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <button className="px-6 py-3 rounded-xl glass border border-emergency-500/30 text-emergency-400 font-medium hover:bg-emergency-500/10 transition-colors">
            View All Alerts
          </button>
        </motion.div>
      </div>
    </section>
  )
}

