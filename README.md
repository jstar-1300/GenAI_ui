# 🚨 Community Disaster Response Hub

An AI-powered community disaster response platform built with **Next.js** and **CopilotKit**. This application provides real-time emergency alerts, resource coordination, and an intelligent AI assistant to help communities during disasters.

## ✨ Features

- **🔴 Live Emergency Alerts** - Real-time disaster notifications with severity levels
- **🏠 Resource Locator** - Find shelters, medical aid, and supply centers
- **🤖 AI Emergency Assistant** - Powered by CopilotKit with generative UI
- **👥 Community Hub** - Connect with neighbors and volunteers
- **📍 Safe Zone Finder** - Locate and navigate to safe areas
- **📞 Emergency Contacts** - Quick access to critical numbers
- **🤖 CoAgents Demo** - Multi-agent AI collaboration demonstration

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm
- OpenAI API key (for the AI assistant)

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Set up environment variables:**

Create a `.env.local` file:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

3. **Run the development server:**

```bash
npm run dev
```

4. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🤖 CopilotKit Features

### AI Actions Available

| Action | Description |
|--------|-------------|
| `findNearestShelter` | Locate the nearest emergency shelter |
| `requestEmergencyHelp` | Submit an emergency help request |
| `getEmergencyContacts` | Get emergency contact numbers |
| `getWeatherConditions` | Get weather and environmental data |
| `getEmergencyChecklist` | Interactive supply checklist |
| `getEvacuationRoute` | Step-by-step evacuation navigation |
| `checkResourceAvailability` | Check supplies, volunteers, vehicles |

### CoAgents Demo

Watch 4 AI agents work together:
1. **Monitor Agent** - Scans for threats
2. **Analysis Agent** - Analyzes severity
3. **Coordinator Agent** - Dispatches resources
4. **Communication Agent** - Sends alerts

## 🎨 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **AI:** CopilotKit
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** TypeScript

## 📁 Project Structure

```
├── app/
│   ├── api/copilotkit/     # CopilotKit API route
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main page
├── components/
│   ├── Header.tsx          # Navigation
│   ├── HeroSection.tsx     # Hero with stats
│   ├── AlertsSection.tsx   # Disaster alerts
│   ├── ResourcesSection.tsx # Resources
│   ├── CommunitySection.tsx # Community hub
│   ├── CoAgentsDemo.tsx    # Multi-agent demo
│   ├── EmergencyChat.tsx   # AI chat
│   └── Footer.tsx          # Footer
└── ...config files
```

## 📚 Learn More

- [CopilotKit Documentation](https://docs.copilotkit.ai/)
- [Next.js Documentation](https://nextjs.org/docs)

---

Built with ❤️ using [CopilotKit](https://docs.copilotkit.ai/)

