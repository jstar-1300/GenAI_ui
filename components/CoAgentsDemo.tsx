'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bot, Play, RotateCcw, CheckCircle2, Loader2, 
  Search, Brain, Users, Bell,
  ArrowRight, Zap, Shield, Activity
} from 'lucide-react'

const agents = [
  {
    id: 'monitor',
    name: 'Monitor Agent',
    icon: Search,
    color: 'from-blue-500 to-cyan-500',
    description: 'Scans disaster feeds & detects new threats',
    tasks: ['Scanning news feeds...', 'Checking weather APIs...', 'Monitoring social media...'],
  },
  {
    id: 'analyst',
    name: 'Analysis Agent',
    icon: Brain,
    color: 'from-purple-500 to-pink-500',
    description: 'Analyzes severity & predicts impact',
    tasks: ['Calculating risk level...', 'Estimating affected area...', 'Predicting spread pattern...'],
  },
  {
    id: 'coordinator',
    name: 'Coordinator Agent',
    icon: Users,
    color: 'from-green-500 to-emerald-500',
    description: 'Assigns resources & volunteers',
    tasks: ['Finding available shelters...', 'Dispatching volunteers...', 'Allocating supplies...'],
  },
  {
    id: 'communicator',
    name: 'Communication Agent',
    icon: Bell,
    color: 'from-orange-500 to-red-500',
    description: 'Sends alerts & notifications',
    tasks: ['Drafting alert message...', 'Sending push notifications...', 'Updating status board...'],
  },
]

type AgentStatus = 'idle' | 'working' | 'complete' | 'waiting'

interface AgentState {
  status: AgentStatus
  currentTask: string
  result: string | null
}

export default function CoAgentsDemo() {
  const [isRunning, setIsRunning] = useState(false)
  const [agentStates, setAgentStates] = useState<Record<string, AgentState>>({
    monitor: { status: 'idle', currentTask: '', result: null },
    analyst: { status: 'idle', currentTask: '', result: null },
    coordinator: { status: 'idle', currentTask: '', result: null },
    communicator: { status: 'idle', currentTask: '', result: null },
  })
  const [finalReport, setFinalReport] = useState<string | null>(null)
  const [scenario, setScenario] = useState('wildfire')

  const scenarios = [
    { id: 'wildfire', name: '🔥 Wildfire Detection', threat: 'Wildfire in Northern District' },
    { id: 'flood', name: '🌊 Flood Warning', threat: 'Flash flood in River Valley' },
    { id: 'earthquake', name: '🏚️ Earthquake Alert', threat: 'Magnitude 5.2 earthquake detected' },
  ]

  const updateAgentState = (agentId: string, updates: Partial<AgentState>) => {
    setAgentStates(prev => ({
      ...prev,
      [agentId]: { ...prev[agentId], ...updates }
    }))
  }

  const simulateAgent = async (agentId: string, tasks: string[]) => {
    updateAgentState(agentId, { status: 'working', result: null })
    
    for (const task of tasks) {
      updateAgentState(agentId, { currentTask: task })
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400))
    }
    
    const results: Record<string, string> = {
      monitor: `Detected: ${scenarios.find(s => s.id === scenario)?.threat}`,
      analyst: 'Severity: HIGH | Est. affected: 2,500 people | Spread: Northeast',
      coordinator: '3 shelters activated | 45 volunteers dispatched | Supplies en route',
      communicator: 'Sent 2,847 alerts | Updated 12 channels | ETA notifications: Complete',
    }
    
    updateAgentState(agentId, { 
      status: 'complete', 
      currentTask: 'Complete',
      result: results[agentId] 
    })
  }

  const runCoAgents = async () => {
    setIsRunning(true)
    setFinalReport(null)
    
    Object.keys(agentStates).forEach(id => {
      updateAgentState(id, { status: 'waiting', currentTask: 'Waiting...', result: null })
    })

    await simulateAgent('monitor', agents[0].tasks)
    await simulateAgent('analyst', agents[1].tasks)
    await simulateAgent('coordinator', agents[2].tasks)
    await simulateAgent('communicator', agents[3].tasks)

    await new Promise(resolve => setTimeout(resolve, 500))
    setFinalReport(`
✅ Multi-Agent Response Complete

📊 Summary:
• Threat detected and analyzed in 4.2 seconds
• Risk level: HIGH (immediate action required)
• Resources deployed: 3 shelters, 45 volunteers
• Notifications sent: 2,847 residents alerted

🤖 Agent Collaboration:
Monitor → Analyst → Coordinator → Communicator

All agents completed their tasks successfully.
    `.trim())
    
    setIsRunning(false)
  }

  const resetDemo = () => {
    setIsRunning(false)
    setFinalReport(null)
    Object.keys(agentStates).forEach(id => {
      updateAgentState(id, { status: 'idle', currentTask: '', result: null })
    })
  }

  const getStatusIcon = (status: AgentStatus) => {
    switch (status) {
      case 'working':
        return <Loader2 className="w-4 h-4 animate-spin text-yellow-400" />
      case 'complete':
        return <CheckCircle2 className="w-4 h-4 text-green-400" />
      case 'waiting':
        return <Activity className="w-4 h-4 text-gray-500 animate-pulse" />
      default:
        return <div className="w-4 h-4 rounded-full bg-gray-600" />
    }
  }

  return (
    <section className="py-20 lg:py-32 relative bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/30 mb-6">
            <Bot className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">CopilotKit CoAgents Demo</span>
          </div>
          <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4">
            <span className="text-white">Multi-Agent </span>
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Collaboration
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Watch multiple AI agents work together autonomously to detect, analyze, 
            coordinate, and respond to disasters in real-time.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {scenarios.map((s) => (
            <button
              key={s.id}
              onClick={() => !isRunning && setScenario(s.id)}
              disabled={isRunning}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                scenario === s.id
                  ? 'bg-purple-500/20 border border-purple-500/50 text-purple-300'
                  : 'glass border border-white/10 text-gray-400 hover:border-white/20'
              } ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="flex justify-center gap-4 mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={runCoAgents}
            disabled={isRunning}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold ${
              isRunning
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white glow-orange'
            }`}
          >
            {isRunning ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Agents Working...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Run CoAgents
              </>
            )}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetDemo}
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-gray-300 font-semibold hover:border-white/20"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </motion.button>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {agents.map((agent, index) => {
            const state = agentStates[agent.id]
            const Icon = agent.icon
            
            return (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {index < agents.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className={`w-6 h-6 ${
                      state.status === 'complete' ? 'text-green-400' : 'text-gray-600'
                    }`} />
                  </div>
                )}
                
                <div className={`glass rounded-2xl p-5 border transition-all duration-300 ${
                  state.status === 'working' 
                    ? 'border-yellow-500/50 shadow-lg shadow-yellow-500/20' 
                    : state.status === 'complete'
                    ? 'border-green-500/50'
                    : 'border-white/5'
                }`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-white text-sm truncate">{agent.name}</h3>
                      <p className="text-xs text-gray-500 truncate">{agent.description}</p>
                    </div>
                    {getStatusIcon(state.status)}
                  </div>
                  
                  <div className="min-h-[60px]">
                    {state.status === 'idle' && (
                      <p className="text-xs text-gray-600 italic">Ready to start</p>
                    )}
                    
                    {state.status === 'waiting' && (
                      <p className="text-xs text-gray-500 animate-pulse">Waiting for previous agent...</p>
                    )}
                    
                    {state.status === 'working' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Zap className="w-3 h-3 text-yellow-400" />
                          <p className="text-xs text-yellow-400">{state.currentTask}</p>
                        </div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full bg-gradient-to-r ${agent.color}`}
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          />
                        </div>
                      </motion.div>
                    )}
                    
                    {state.status === 'complete' && state.result && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-2 rounded-lg bg-green-500/10 border border-green-500/20"
                      >
                        <p className="text-xs text-green-400">{state.result}</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <AnimatePresence>
          {finalReport && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="glass rounded-2xl p-6 border border-green-500/30 bg-green-500/5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">CoAgents Report</h3>
                    <p className="text-xs text-gray-400">All agents completed successfully</p>
                  </div>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono bg-black/20 rounded-lg p-4">
                  {finalReport}
                </pre>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="font-display text-xl font-bold text-white mb-6">How CoAgents Work</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="glass rounded-xl p-5 border border-white/5">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">1️⃣</span>
              </div>
              <h4 className="font-semibold text-white mb-2">Autonomous Execution</h4>
              <p className="text-sm text-gray-400">Each agent works independently on its specialized task without human intervention</p>
            </div>
            <div className="glass rounded-xl p-5 border border-white/5">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">2️⃣</span>
              </div>
              <h4 className="font-semibold text-white mb-2">Data Handoff</h4>
              <p className="text-sm text-gray-400">Agents pass results to the next agent in the pipeline, building on each other&apos;s work</p>
            </div>
            <div className="glass rounded-xl p-5 border border-white/5">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-xl">3️⃣</span>
              </div>
              <h4 className="font-semibold text-white mb-2">Unified Response</h4>
              <p className="text-sm text-gray-400">All agents collaborate to produce a comprehensive, coordinated response</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

