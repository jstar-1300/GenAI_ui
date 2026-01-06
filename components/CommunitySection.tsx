'use client'

import { motion } from 'framer-motion'
import { 
  Users, 
  MessageCircle, 
  HandHeart, 
  Star, 
  ThumbsUp,
  ArrowRight,
  Share2 
} from 'lucide-react'

const volunteers = [
  { name: 'Sarah M.', role: 'Medical', avatar: 'SM', color: 'from-pink-500 to-rose-500' },
  { name: 'John D.', role: 'Transport', avatar: 'JD', color: 'from-blue-500 to-indigo-500' },
  { name: 'Emily R.', role: 'Supplies', avatar: 'ER', color: 'from-green-500 to-emerald-500' },
  { name: 'Mike K.', role: 'Shelter', avatar: 'MK', color: 'from-orange-500 to-amber-500' },
]

const recentUpdates = [
  {
    id: 1,
    user: 'Maria G.',
    avatar: 'MG',
    color: 'from-purple-500 to-violet-500',
    message: 'Road on Highway 12 is now clear. Emergency vehicles can pass.',
    time: '5 min ago',
    likes: 24,
    verified: true,
  },
  {
    id: 2,
    user: 'Tom H.',
    avatar: 'TH',
    color: 'from-cyan-500 to-blue-500',
    message: 'Community center at Oak Street has space for 50 more people.',
    time: '12 min ago',
    likes: 18,
    verified: true,
  },
  {
    id: 3,
    user: 'Lisa W.',
    avatar: 'LW',
    color: 'from-amber-500 to-yellow-500',
    message: 'Free hot meals being served at First Baptist Church until 8 PM.',
    time: '25 min ago',
    likes: 45,
    verified: false,
  },
]

const impactStats = [
  { value: '2,847', label: 'People Helped Today' },
  { value: '156', label: 'Active Volunteers' },
  { value: '89%', label: 'Requests Fulfilled' },
  { value: '$45K', label: 'Resources Distributed' },
]

export default function CommunitySection() {
  return (
    <section id="community" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/30 mb-6">
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">Together We're Stronger</span>
          </div>
          <h2 className="font-display text-3xl lg:text-5xl font-bold mb-4">
            <span className="text-white">Community </span>
            <span className="gradient-text">Hub</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Connect with neighbors, share updates, and coordinate relief efforts together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Volunteers */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 border border-white/5"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <HandHeart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Active Volunteers</h3>
                <p className="text-sm text-gray-400">156 helping right now</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              {volunteers.map((volunteer, index) => (
                <motion.div
                  key={volunteer.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${volunteer.color} flex items-center justify-center text-white font-semibold text-sm`}>
                    {volunteer.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{volunteer.name}</p>
                    <p className="text-xs text-gray-400">{volunteer.role}</p>
                  </div>
                  <Star className="w-4 h-4 text-yellow-400" />
                </motion.div>
              ))}
            </div>

            <button className="w-full py-3 rounded-xl glass border border-purple-500/30 text-purple-400 font-medium hover:bg-purple-500/10 transition-colors flex items-center justify-center gap-2">
              <HandHeart className="w-4 h-4" />
              Become a Volunteer
            </button>
          </motion.div>

          {/* Live Updates */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-2xl p-6 border border-white/5 lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Live Community Updates</h3>
                  <p className="text-sm text-gray-400">Real-time information from neighbors</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs font-medium text-green-400">LIVE</span>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              {recentUpdates.map((update, index) => (
                <motion.div
                  key={update.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${update.color} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}>
                      {update.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-white">{update.user}</span>
                        {update.verified && (
                          <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 text-xs">Verified</span>
                        )}
                        <span className="text-xs text-gray-500">{update.time}</span>
                      </div>
                      <p className="text-gray-300">{update.message}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm">
                          <ThumbsUp className="w-4 h-4" />
                          <span>{update.likes}</span>
                        </button>
                        <button className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm">
                          <Share2 className="w-4 h-4" />
                          <span>Share</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Share an update with your community..."
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-emergency-500/50 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emergency-500 to-emergency-600 text-white font-medium flex items-center gap-2"
              >
                Post
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 glass rounded-2xl p-8 border border-white/5"
        >
          <h3 className="font-display text-xl font-bold text-white text-center mb-8">
            Today&apos;s Impact
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-3xl lg:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

