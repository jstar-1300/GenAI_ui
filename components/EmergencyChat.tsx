'use client'

import { CopilotPopup } from '@copilotkit/react-ui'
import { useCopilotReadable, useCopilotAction } from '@copilotkit/react-core'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Bot, AlertTriangle, MapPin, Phone, CheckCircle, 
  Thermometer, Droplets, Wind, Eye, Clock, Users,
  Package, Truck, Bell, Navigation,
  ChevronRight, ExternalLink, Copy, Share2
} from 'lucide-react'

// Sample disaster data for AI context
const disasterData = {
  activeAlerts: [
    { type: 'Wildfire', location: 'Northern District', severity: 'critical' },
    { type: 'Flash Flood', location: 'River Valley', severity: 'high' },
    { type: 'Severe Storm', location: 'Coastal Region', severity: 'moderate' },
  ],
  shelters: [
    { name: 'Community Shelter A', address: '123 Main Street', capacity: '85%', open: true },
    { name: 'Red Cross Station', address: '456 Oak Avenue', capacity: '60%', open: true },
  ],
  emergencyContacts: {
    emergency: '911',
    disasterHotline: '1-800-621-3362',
    crisisText: 'Text HOME to 741741',
  },
}

export default function EmergencyChat() {
  const [helpRequests, setHelpRequests] = useState<Array<{
    type: string;
    location: string;
    status: string;
  }>>([])

  // Make disaster data readable to the AI
  useCopilotReadable({
    description: 'Current disaster situation and emergency information',
    value: disasterData,
  })

  useCopilotReadable({
    description: 'Active help requests from users',
    value: helpRequests,
  })

  // Action for finding nearest shelter
  useCopilotAction({
    name: 'findNearestShelter',
    description: 'Find the nearest emergency shelter based on user location',
    parameters: [
      {
        name: 'userLocation',
        type: 'string',
        description: 'The user\'s current location or area',
        required: true,
      },
    ],
    handler: async ({ userLocation }) => {
      return {
        shelter: disasterData.shelters[0],
        distance: '0.8 miles',
        directions: `Head north on Main Street from ${userLocation}`,
      }
    },
    render: ({ status, result }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 animate-pulse">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-400 animate-bounce" />
              <span className="text-blue-300">Finding nearest shelter...</span>
            </div>
          </div>
        )
      }
      
      if (status === 'complete' && result) {
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-safe-500/10 border border-safe-500/30"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-safe-500/20 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-safe-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white">{result.shelter.name}</h4>
                <p className="text-sm text-gray-400">{result.shelter.address}</p>
                <p className="text-sm text-safe-400 mt-1">{result.distance} away</p>
                <p className="text-sm text-gray-300 mt-2">{result.directions}</p>
              </div>
            </div>
          </motion.div>
        )
      }
      
      return <></>
    },
  })

  // Action for requesting help
  useCopilotAction({
    name: 'requestEmergencyHelp',
    description: 'Submit an emergency help request',
    parameters: [
      {
        name: 'helpType',
        type: 'string',
        description: 'Type of help needed (medical, rescue, supplies, shelter)',
        required: true,
      },
      {
        name: 'location',
        type: 'string',
        description: 'Location where help is needed',
        required: true,
      },
      {
        name: 'urgency',
        type: 'string',
        description: 'Urgency level (critical, high, medium)',
        required: true,
      },
    ],
    handler: async ({ helpType, location, urgency }) => {
      const newRequest = {
        type: helpType,
        location: location,
        status: 'submitted',
        urgency: urgency,
        id: Date.now().toString(),
      }
      setHelpRequests(prev => [...prev, newRequest])
      return { success: true, requestId: newRequest.id, estimatedResponse: '15-30 minutes' }
    },
    render: ({ status, result, args }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 rounded-xl bg-emergency-500/10 border border-emergency-500/30 animate-pulse">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-emergency-400 animate-bounce" />
              <span className="text-emergency-300">Submitting help request...</span>
            </div>
          </div>
        )
      }
      
      if (status === 'complete' && result) {
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-safe-500/10 border border-safe-500/30"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-safe-500/20 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-safe-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Help Request Submitted</h4>
                <p className="text-sm text-gray-400">Request ID: {result.requestId}</p>
                <p className="text-sm text-safe-400 mt-1">
                  Estimated response: {result.estimatedResponse}
                </p>
                <div className="mt-2 p-2 rounded-lg bg-white/5 text-xs text-gray-400">
                  <p>Type: {args?.helpType}</p>
                  <p>Location: {args?.location}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )
      }
      
      return <></>
    },
  })

  // Action for getting emergency contacts
  useCopilotAction({
    name: 'getEmergencyContacts',
    description: 'Get emergency contact numbers',
    parameters: [],
    handler: async () => {
      return disasterData.emergencyContacts
    },
    render: ({ status, result }) => {
      if (status === 'complete' && result) {
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Phone className="w-5 h-5 text-blue-400" />
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-white">Emergency Contacts</h4>
                <div className="space-y-1">
                  <p className="text-sm">
                    <span className="text-gray-400">Emergency: </span>
                    <span className="text-white font-mono">{result.emergency}</span>
                  </p>
                  <p className="text-sm">
                    <span className="text-gray-400">Disaster Hotline: </span>
                    <span className="text-white font-mono">{result.disasterHotline}</span>
                  </p>
                  <p className="text-sm">
                    <span className="text-gray-400">Crisis Text: </span>
                    <span className="text-white font-mono">{result.crisisText}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )
      }
      return <></>
    },
  })

  // Weather Dashboard Action
  useCopilotAction({
    name: 'getWeatherConditions',
    description: 'Get current weather and environmental conditions for disaster awareness',
    parameters: [
      { name: 'location', type: 'string', description: 'Location to check weather', required: true }
    ],
    handler: async ({ location }) => {
      return {
        location,
        temperature: 89,
        humidity: 45,
        windSpeed: 25,
        visibility: 2,
        airQuality: 'Unhealthy',
        fireRisk: 'Extreme',
        lastUpdated: new Date().toLocaleTimeString(),
      }
    },
    render: ({ status, result }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 animate-pulse">
            <div className="flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-purple-400 animate-pulse" />
              <span className="text-purple-300">Fetching weather data...</span>
            </div>
          </div>
        )
      }
      
      if (status === 'complete' && result) {
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/30"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-white flex items-center gap-2">
                <Eye className="w-4 h-4 text-purple-400" />
                Weather: {result.location}
              </h4>
              <span className="text-xs text-gray-500">{result.lastUpdated}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="p-2 rounded-lg bg-white/5 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-red-400" />
                <div>
                  <p className="text-xs text-gray-400">Temp</p>
                  <p className="text-white font-mono">{result.temperature}°F</p>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-400" />
                <div>
                  <p className="text-xs text-gray-400">Humidity</p>
                  <p className="text-white font-mono">{result.humidity}%</p>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 flex items-center gap-2">
                <Wind className="w-4 h-4 text-cyan-400" />
                <div>
                  <p className="text-xs text-gray-400">Wind</p>
                  <p className="text-white font-mono">{result.windSpeed} mph</p>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 flex items-center gap-2">
                <Eye className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Visibility</p>
                  <p className="text-white font-mono">{result.visibility} mi</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded-full text-xs bg-red-500/20 text-red-400 border border-red-500/30">
                🔥 Fire Risk: {result.fireRisk}
              </span>
              <span className="px-2 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                💨 Air: {result.airQuality}
              </span>
            </div>
          </motion.div>
        )
      }
      return <></>
    },
  })

  // Emergency Checklist Action
  useCopilotAction({
    name: 'getEmergencyChecklist',
    description: 'Get an interactive emergency supply checklist',
    parameters: [
      { name: 'disasterType', type: 'string', description: 'Type of disaster (fire, flood, earthquake, storm)', required: true }
    ],
    handler: async ({ disasterType }) => {
      const checklists: Record<string, Array<{item: string, critical: boolean}>> = {
        fire: [
          { item: 'N95 Masks', critical: true },
          { item: 'Important Documents', critical: true },
          { item: 'Medications', critical: true },
          { item: 'Water (1 gal/person/day)', critical: true },
          { item: 'Phone Charger', critical: false },
          { item: 'Pet Supplies', critical: false },
        ],
        flood: [
          { item: 'Life Jackets', critical: true },
          { item: 'Waterproof Bags', critical: true },
          { item: 'First Aid Kit', critical: true },
          { item: 'Flashlight + Batteries', critical: true },
          { item: 'Non-perishable Food', critical: false },
        ],
        earthquake: [
          { item: 'Sturdy Shoes', critical: true },
          { item: 'First Aid Kit', critical: true },
          { item: 'Water', critical: true },
          { item: 'Whistle', critical: true },
          { item: 'Dust Mask', critical: false },
        ],
        storm: [
          { item: 'Flashlight + Batteries', critical: true },
          { item: 'Battery-powered Radio', critical: true },
          { item: 'Water', critical: true },
          { item: 'Non-perishable Food', critical: true },
        ],
      }
      return {
        disasterType,
        items: checklists[disasterType.toLowerCase()] || checklists.fire,
      }
    },
    render: ({ status, result }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 animate-pulse">
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-amber-400" />
              <span className="text-amber-300">Preparing checklist...</span>
            </div>
          </div>
        )
      }
      
      if (status === 'complete' && result) {
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30"
          >
            <h4 className="font-semibold text-white flex items-center gap-2 mb-3">
              <Package className="w-4 h-4 text-amber-400" />
              {result.disasterType} Emergency Kit
            </h4>
            
            <div className="space-y-2">
              {result.items.map((item: {item: string, critical: boolean}, idx: number) => (
                <label key={idx} className="flex items-center gap-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                  <input type="checkbox" className="w-4 h-4 rounded border-amber-500" />
                  <span className="text-sm text-white flex-1">{item.item}</span>
                  {item.critical && (
                    <span className="px-2 py-0.5 rounded text-xs bg-red-500/20 text-red-400">Critical</span>
                  )}
                </label>
              ))}
            </div>
            
            <div className="flex gap-2 mt-3">
              <button className="flex-1 px-3 py-2 rounded-lg bg-amber-500/20 text-amber-400 text-sm hover:bg-amber-500/30 transition-colors flex items-center justify-center gap-1">
                <Copy className="w-3 h-3" /> Copy
              </button>
              <button className="flex-1 px-3 py-2 rounded-lg bg-amber-500/20 text-amber-400 text-sm hover:bg-amber-500/30 transition-colors flex items-center justify-center gap-1">
                <Share2 className="w-3 h-3" /> Share
              </button>
            </div>
          </motion.div>
        )
      }
      return <></>
    },
  })

  // Evacuation Route Action
  useCopilotAction({
    name: 'getEvacuationRoute',
    description: 'Get evacuation routes with step-by-step navigation',
    parameters: [
      { name: 'fromLocation', type: 'string', description: 'Starting location', required: true },
      { name: 'toDestination', type: 'string', description: 'Destination or shelter', required: false }
    ],
    handler: async ({ fromLocation, toDestination }) => {
      return {
        from: fromLocation,
        to: toDestination || 'Community Shelter A',
        distance: '2.3 miles',
        estimatedTime: '8 minutes',
        steps: [
          { instruction: 'Head north on Main Street', distance: '0.5 mi', warning: null },
          { instruction: 'Turn right onto Oak Avenue', distance: '0.8 mi', warning: 'Road may be congested' },
          { instruction: 'Continue past the gas station', distance: '0.4 mi', warning: null },
          { instruction: 'Turn left onto Shelter Road', distance: '0.6 mi', warning: 'Follow emergency signs' },
        ],
        roadConditions: [
          { road: 'Highway 12', status: 'closed' },
          { road: 'Main Street', status: 'open' },
          { road: 'Oak Avenue', status: 'slow' },
        ]
      }
    },
    render: ({ status, result }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 animate-pulse">
            <div className="flex items-center gap-2">
              <Navigation className="w-5 h-5 text-green-400 animate-spin" />
              <span className="text-green-300">Calculating safest route...</span>
            </div>
          </div>
        )
      }
      
      if (status === 'complete' && result) {
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-green-500/10 border border-green-500/30"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-white flex items-center gap-2">
                <Navigation className="w-4 h-4 text-green-400" />
                Evacuation Route
              </h4>
              <div className="text-right">
                <p className="text-xs text-gray-400">{result.distance}</p>
                <p className="text-sm text-green-400 font-mono">{result.estimatedTime}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 mb-3">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-gray-300">{result.from}</span>
              <ChevronRight className="w-4 h-4 text-gray-500" />
              <MapPin className="w-4 h-4 text-green-400" />
              <span className="text-sm text-white">{result.to}</span>
            </div>
            
            <div className="mb-3">
              <p className="text-xs text-gray-400 mb-1">Road Conditions:</p>
              <div className="flex flex-wrap gap-1">
                {result.roadConditions.map((road: {road: string, status: string}, idx: number) => (
                  <span 
                    key={idx}
                    className={`px-2 py-0.5 rounded text-xs ${
                      road.status === 'closed' ? 'bg-red-500/20 text-red-400' :
                      road.status === 'slow' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-green-500/20 text-green-400'
                    }`}
                  >
                    {road.road}: {road.status}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="space-y-2 mb-3">
              {result.steps.map((step: {instruction: string, distance: string, warning: string | null}, idx: number) => (
                <div key={idx} className="flex items-start gap-2 text-sm">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-white">{step.instruction}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{step.distance}</span>
                      {step.warning && (
                        <span className="text-xs text-yellow-400">⚠️ {step.warning}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full px-4 py-2 rounded-lg bg-green-500 text-white font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Open in Maps
            </button>
          </motion.div>
        )
      }
      return <></>
    },
  })

  // Resource Status Action
  useCopilotAction({
    name: 'checkResourceAvailability',
    description: 'Check availability of emergency resources like supplies, volunteers, vehicles',
    parameters: [
      { name: 'resourceType', type: 'string', description: 'Type of resource (supplies, volunteers, vehicles, medical)', required: true }
    ],
    handler: async ({ resourceType }) => {
      const resources: Record<string, { type: string, items: Array<{name: string, available: number, needed: number, unit: string}> }> = {
        supplies: {
          type: 'Emergency Supplies',
          items: [
            { name: 'Water Bottles', available: 450, needed: 200, unit: 'bottles' },
            { name: 'Blankets', available: 89, needed: 150, unit: 'units' },
            { name: 'First Aid Kits', available: 34, needed: 50, unit: 'kits' },
            { name: 'MREs', available: 320, needed: 100, unit: 'meals' },
          ]
        },
        volunteers: {
          type: 'Volunteers',
          items: [
            { name: 'Medical Staff', available: 12, needed: 20, unit: 'people' },
            { name: 'Drivers', available: 8, needed: 10, unit: 'people' },
            { name: 'General Help', available: 45, needed: 30, unit: 'people' },
            { name: 'Translators', available: 3, needed: 8, unit: 'people' },
          ]
        },
        vehicles: {
          type: 'Vehicles',
          items: [
            { name: 'Ambulances', available: 4, needed: 6, unit: 'vehicles' },
            { name: 'Buses', available: 2, needed: 3, unit: 'vehicles' },
            { name: 'Supply Trucks', available: 5, needed: 4, unit: 'vehicles' },
          ]
        },
        medical: {
          type: 'Medical Supplies',
          items: [
            { name: 'Bandages', available: 200, needed: 100, unit: 'boxes' },
            { name: 'Medications', available: 45, needed: 80, unit: 'units' },
            { name: 'Oxygen Tanks', available: 8, needed: 12, unit: 'tanks' },
          ]
        }
      }
      return resources[resourceType.toLowerCase()] || resources.supplies
    },
    render: ({ status, result }) => {
      if (status === 'executing') {
        return (
          <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 animate-pulse">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-300">Checking resource status...</span>
            </div>
          </div>
        )
      }
      
      if (status === 'complete' && result) {
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30"
          >
            <h4 className="font-semibold text-white flex items-center gap-2 mb-3">
              <Truck className="w-4 h-4 text-cyan-400" />
              {result.type} Status
            </h4>
            
            <div className="space-y-3">
              {result.items.map((item: {name: string, available: number, needed: number, unit: string}, idx: number) => {
                const percentage = Math.min((item.available / item.needed) * 100, 100)
                const isLow = percentage < 50
                const isGood = percentage >= 100
                
                return (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white">{item.name}</span>
                      <span className={`font-mono ${isLow ? 'text-red-400' : isGood ? 'text-green-400' : 'text-yellow-400'}`}>
                        {item.available}/{item.needed} {item.unit}
                      </span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className={`h-full rounded-full ${
                          isLow ? 'bg-red-500' : isGood ? 'bg-green-500' : 'bg-yellow-500'
                        }`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
            
            <button className="w-full mt-4 px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 font-medium hover:bg-cyan-500/30 transition-colors flex items-center justify-center gap-2">
              <Bell className="w-4 h-4" />
              Request More Resources
            </button>
          </motion.div>
        )
      }
      return <></>
    },
  })

  return (
    <>
      {/* AI Assistant Indicator */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-24 right-6 z-40"
      >
        <div className="glass rounded-full px-4 py-2 border border-emergency-500/30 flex items-center gap-2">
          <Bot className="w-4 h-4 text-emergency-400" />
          <span className="text-sm text-gray-300">AI Assistant Ready</span>
          <div className="w-2 h-2 bg-safe-500 rounded-full animate-pulse" />
        </div>
      </motion.div>

      {/* CopilotKit Popup Chat */}
      <CopilotPopup
        instructions={`You are an AI emergency assistant for the Community Disaster Response platform. 
        Your role is to help people during disasters by:
        1. Providing information about current alerts and dangers
        2. Helping find nearby shelters and safe zones
        3. Assisting with emergency help requests
        4. Providing emergency contact information
        5. Offering safety tips and guidance
        
        Be calm, clear, and helpful. Prioritize safety above all. If someone is in immediate danger, 
        always recommend calling 911 first. Use the available actions to provide real-time assistance.
        
        Current situation: There are active disaster alerts including wildfires, flash floods, and severe storms.`}
        labels={{
          title: 'Emergency AI Assistant',
          initial: 'Hi! I\'m your Emergency AI Assistant. I can help you find shelters, submit help requests, get emergency contacts, or answer questions about the current disaster situation. How can I assist you?',
          placeholder: 'Ask about shelters, alerts, or request help...',
        }}
        className="!bg-slate-900/95 !backdrop-blur-xl !border-emergency-500/20"
      />
    </>
  )
}

