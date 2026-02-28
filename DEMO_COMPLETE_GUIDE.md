# 🎬 Complete Demo Guide - DevSparks Networking Copilot

## 🎯 Overview

This guide walks you through a complete, holistic demo of the DevSparks Networking Copilot, showcasing all features including the new MCP, Powers, and Hooks integrations.

**Demo Duration**: 6-8 minutes (comprehensive) or 4 minutes (core features only)

---

## ✅ Pre-Demo Checklist

### 1. Verify Servers are Running
```bash
# Check backend
curl http://localhost:3001/health

# Check frontend
# Open http://localhost:3000 in browser
```

Both should be running! If not:
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

### 2. Optional: Setup MCP (for advanced demo)
```bash
# Install uv if not already installed
uv --version

# If not installed:
curl -LsSf https://astral.sh/uv/install.sh | sh  # macOS/Linux
# OR
powershell -c "irm https://astral.sh/uv/install.ps1 | iex"  # Windows
```

### 3. Prepare Demo Environment
- [ ] Clean browser window (incognito mode recommended)
- [ ] Browser zoom at 100% or 110%
- [ ] Close unnecessary tabs
- [ ] Clear browser console (F12 → Console → Clear)
- [ ] Have this guide open on another screen
- [ ] Screen recording tool ready (QuickTime, OBS, Loom)

---

## 🎬 Demo Script - Complete Version (6-8 minutes)

### Part 1: Introduction (30 seconds)

**What to say:**
> "Hi! This is the DevSparks Networking Copilot - an Agentic AI system built for DevSparks 2026 in Pune. It helps developers discover relevant speakers, sessions, and networking opportunities using AWS Bedrock, multi-agent orchestration, and external integrations like GitHub and LinkedIn."

**What to show:**
- Open http://localhost:3000
- Show the landing page with three tabs

---

### Part 2: Profile Setup (45 seconds)

**What to say:**
> "First, I'll set up my profile with my skills, interests, and learning goals. The AI agent uses this to generate personalized recommendations."

**What to do:**
1. Click "Profile" tab
2. Fill in the form:

```
Name: Alex Developer

Skills: AWS Bedrock, Python, Multi-Agent Systems, React, NVIDIA CUDA

Interests: Agentic AI, Production AI, Multi-Agent Orchestration, AI Observability, Healthcare AI

Tech Stack: AWS Bedrock, Lambda, DynamoDB, NVIDIA DGX, Microsoft Azure

Learning Goals: Production-ready agentic apps, Multi-agent frameworks, AI observability, Context engineering
```

3. Click "Save Profile"

**What to say:**
> "The agent now understands my technical background and what I want to learn at DevSparks."

---

### Part 3: Dashboard & Recommendations (90 seconds)

**What to say:**
> "The agent immediately generates personalized recommendations using a scoring algorithm that matches my skills and interests with speakers and sessions."

**What to do:**
1. Click "Dashboard" tab
2. Scroll through people recommendations
3. Point out match scores

**What to say:**
> "Notice Anannya Roy from AWS has a high match score because we share interests in production AI and AWS Bedrock. The agent ranks everyone by relevance."

**Show Social Features:**
4. Hover over a person card
5. Click "LinkedIn" button

**What to say:**
> "The social integration features let me copy a personalized LinkedIn connection message. Watch - it's already copied to my clipboard!"

6. Show the alert with the message
7. Click "GitHub" button

**What to say:**
> "This searches GitHub for their profile so I can see their technical work and contributions."

8. Click "Connect" button

**What to say:**
> "And I can track who I've connected with. See - it now shows 'Connected' and the button is disabled."

**Show Sessions:**
9. Scroll to sessions section

**What to say:**
> "The agent also recommends sessions aligned with my learning goals - like 'Getting Agentic Apps Ready for Production' by Anannya Roy and 'Building Multi-Agent Workflows' with Microsoft."

---

### Part 4: AI Chat Assistant (2-3 minutes)

**What to say:**
> "Now the powerful part - the AI chat assistant. It uses natural language understanding to help me find people and sessions."

**What to do:**
1. Click "AI Assistant" tab
2. Read the welcome message

**Query 1: Find People (30 seconds)**

Type:
```
Who should I connect with if I work on AI infrastructure?
```

**What to say while waiting:**
> "The agent analyzes my intent, searches through all attendees, and ranks them by relevance."

**After response:**
> "Perfect! It recommends Anannya Roy from AWS and Sunil Patel from NVIDIA - both experts in AI infrastructure. Notice it explains why each person is relevant."

**Query 2: Find Sessions (30 seconds)**

Type:
```
Which sessions match my interest in multi-agent systems?
```

**What to say:**
> "It recommends the Microsoft Agent Framework session and the panel on Context in the Age of AI - exactly what I need."

**Query 3: Conversation Starter (60 seconds) - THE WOW MOMENT**

Type:
```
Generate a conversation starter for meeting Anannya Roy
```

**What to say while waiting:**
> "This is where it gets really impressive. Watch how the agent generates a personalized introduction."

**After response:**
> "Look at this! It mentions her specific session on production observability, asks relevant technical questions about AWS Bedrock, and even suggests attending a session together. This makes networking so much easier - no more awkward introductions!"

**Optional Query 4: Healthcare AI (if time)**

Type:
```
Who should I meet if I'm interested in healthcare AI?
```

**What to say:**
> "The agent adapts to different queries and finds Gaurav Tripathi who's building India's first sovereign healthcare foundation model with agentic AI."

---

### Part 5: Architecture & Technology (60 seconds)

**What to say:**
> "Let me show you what's happening under the hood."

**Option A: Show code in editor**
- Open `backend/agent/orchestrator.js`
- Briefly show the multi-agent architecture

**Option B: Explain verbally**

**What to say:**
> "This uses a multi-agent orchestration pattern. When you ask a question:
> 
> 1. The **BedrockAgent** analyzes your intent using AWS Bedrock with Claude 3 Sonnet
> 2. The **AgentOrchestrator** coordinates the workflow
> 3. The **RecommendationEngine** scores and ranks results using a matching algorithm
> 4. The **MemoryStore** tracks interactions to avoid repeated recommendations
> 
> It demonstrates key agentic AI patterns: autonomous reasoning, multi-step orchestration, tool use, and memory-augmented generation."

---

### Part 6: Advanced Features - MCP & Hooks (Optional, 60 seconds)

**What to say:**
> "The system also integrates with external tools through Model Context Protocol and automated hooks."

**Show MCP (if configured):**
1. Open Kiro IDE (if available)
2. Show MCP servers panel
3. Mention GitHub and Fetch servers

**What to say:**
> "The GitHub MCP server can search for similar profiles, find repositories, and show developer activity. The Fetch server can pull real-time documentation."

**Show Hooks:**
1. Mention the three hooks:
   - Networking follow-up reminder
   - Profile enhancement suggestions
   - GitHub profile finder

**What to say:**
> "Hooks automate workflows - like automatically finding GitHub profiles after recommendations, or reminding me to follow up with connections after the event."

---

### Part 7: Closing (30 seconds)

**What to say:**
> "This is a production-ready agentic AI system that solves real conference networking challenges. With 22+ speakers and 13+ sessions at DevSparks Pune, it's hard to know who to meet. This system makes intelligent recommendations, generates personalized conversation starters, and even integrates with LinkedIn and GitHub.
>
> The architecture is cloud-native and ready to deploy on AWS with Lambda, API Gateway, and DynamoDB. It showcases the power of AWS Bedrock for building intelligent agents that actually help people."

---

## 🎯 Demo Script - Core Version (4 minutes)

For a shorter demo, follow this condensed version:

### 1. Introduction (15 seconds)
"Agentic AI system for DevSparks 2026 conference networking."

### 2. Profile Setup (30 seconds)
Fill in profile, click save.

### 3. Dashboard (45 seconds)
Show recommendations, demonstrate one social button (LinkedIn or Connect).

### 4. AI Chat (2 minutes)
- Query 1: "Who should I connect with if I work on AI infrastructure?"
- Query 2: "Which sessions match my interest in multi-agent systems?"
- Query 3: "Generate a conversation starter for meeting Anannya Roy" ⭐

### 5. Architecture (30 seconds)
Explain multi-agent orchestration and AWS Bedrock.

### 6. Closing (15 seconds)
"Production-ready, cloud-native, solves real problems."

---

## 📊 Feature Checklist

### Core Features ✅
- [x] Profile-based recommendations
- [x] AI chat with natural language
- [x] Personalized conversation starters
- [x] Match scoring algorithm
- [x] Responsive design

### Social Features ✅
- [x] LinkedIn message generation
- [x] GitHub profile search
- [x] Connection tracking
- [x] Connection status badges

### Advanced Features ✅
- [x] MCP server integration (GitHub, Fetch)
- [x] Kiro Hooks (3 automated workflows)
- [x] Steering files (AI guidance)
- [x] Multi-agent orchestration

### Data ✅
- [x] 12 real DevSparks 2026 speakers
- [x] 15 mock attendees
- [x] 8 real sessions
- [x] Social profile mappings

---

## 🎥 Recording Tips

### Setup
1. **Resolution**: 1080p minimum
2. **Frame rate**: 30fps or 60fps
3. **Audio**: Enable microphone for voiceover
4. **Duration**: 4-8 minutes depending on version

### Tools
- **macOS**: QuickTime Player (File → New Screen Recording)
- **Windows**: Xbox Game Bar (Win + G)
- **Cross-platform**: OBS Studio or Loom

### Best Practices
1. Speak naturally, not from a script
2. Show enthusiasm - this is cool tech!
3. Pause after conversation starter to highlight it
4. Mention AWS Bedrock, Claude 3 Sonnet, multi-agent orchestration
5. Keep mouse movements smooth
6. Avoid long pauses

---

## 💡 Key Talking Points

### Must Mention
1. **"Agentic AI system"** - Autonomous reasoning, not keyword matching
2. **"AWS Bedrock with Claude 3 Sonnet"** - Production AI service
3. **"Multi-agent orchestration"** - Multiple AI components working together
4. **"Personalized conversation starters"** - The wow moment
5. **"Production-ready architecture"** - Cloud-native, scalable

### Nice to Mention
- Real DevSparks 2026 data (12 speakers, 8 sessions)
- Scoring algorithm (2-5 points per match)
- Memory system (avoids repeats)
- Social integration (LinkedIn, GitHub)
- MCP and Hooks (external integrations)
- Responsive design (works on mobile)

---

## 🐛 Troubleshooting During Demo

### App Not Loading
- Check both servers are running
- Hard refresh: Cmd/Ctrl + Shift + R

### Recommendations Not Showing
- Make sure profile is saved
- Check browser console for errors

### Social Buttons Not Working
- LinkedIn: Message should copy to clipboard
- GitHub: Should open new tab with search
- Connect: Should show alert and update badge

### Chat Not Responding
- Profile must be saved first
- Check backend terminal for errors
- Try refreshing the page

---

## 📝 Post-Demo Actions

### For Posting
1. **Title**: "DevSparks Networking Copilot - Agentic AI Demo"
2. **Description**: Use template from DEMO_GUIDE.md
3. **Hashtags**: #AgenticAI #AWS #Bedrock #DevSparks2026 #MultiAgent

### For Feedback
1. Note what worked well
2. Note what could be improved
3. Gather questions from audience
4. Update demo script based on feedback

---

## 🎉 Success Metrics

Your demo is successful if you:
- ✅ Show all three main features (Profile, Dashboard, Chat)
- ✅ Demonstrate the conversation starter (wow moment)
- ✅ Explain the agentic AI architecture
- ✅ Show at least one social feature (LinkedIn/GitHub/Connect)
- ✅ Mention AWS Bedrock and multi-agent orchestration
- ✅ Complete within time limit (4-8 minutes)

---

## 📚 Additional Resources

- **Quick Start**: START_HERE.md
- **Technical Details**: docs/ARCHITECTURE.md
- **MCP Setup**: MCP_SETUP.md
- **Deployment**: DEPLOYMENT.md
- **Project Summary**: PROJECT_SUMMARY.md

---

## 🚀 You're Ready!

Everything is implemented and ready to demo. The app showcases:
- ✅ Real agentic AI patterns
- ✅ Production-ready architecture
- ✅ AWS Bedrock integration
- ✅ Multi-agent orchestration
- ✅ Social networking features
- ✅ External integrations (MCP, Hooks)
- ✅ Responsive, polished UI

**Open http://localhost:3000 and start your demo!**

Good luck with DevSparks 2026! 🎉

---

Built with ❤️ for DevSparks 2026 Pune • February 28, 2026
