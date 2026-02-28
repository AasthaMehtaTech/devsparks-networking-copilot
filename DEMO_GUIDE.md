# 🎬 DevSparks Networking Copilot - Complete Demo Guide

## Quick Start (5 minutes)

### 1. Install & Run
```bash
# Install dependencies
npm run install:all

# Terminal 1: Start backend
cd backend && npm run dev

# Terminal 2: Start frontend  
cd frontend && npm run dev
```

Visit: **http://localhost:3000**

### 2. Demo Profile (Copy & Paste)
```
Name: Alex Developer
Skills: AWS Bedrock, Python, Multi-Agent Systems, React, NVIDIA CUDA
Interests: Agentic AI, Production AI, Multi-Agent Orchestration, AI Observability
Tech Stack: AWS Bedrock, Lambda, DynamoDB, NVIDIA DGX, Microsoft Azure
Learning Goals: Production-ready agentic apps, Multi-agent frameworks, AI observability
```

### 3. Demo Questions (Copy & Paste)

**Q1: AI Infrastructure (30s)**
```
Who should I connect with if I work on AI infrastructure?
```
Expected: Anannya Roy (AWS), Sunil Patel (NVIDIA)

**Q2: Multi-Agent Sessions (30s)**
```
Which sessions match my interest in multi-agent systems?
```
Expected: Microsoft Agent Framework, Context in AI panel

**Q3: Conversation Starter (60s) ⭐ WOW MOMENT**
```
Generate a conversation starter for meeting Anannya Roy
```
Expected: Personalized intro about production observability

**Q4: Healthcare AI (Optional)**
```
Who should I meet if I'm interested in healthcare AI?
```
Expected: Gaurav Tripathi (Sovereign Healthcare AI)

**Q5: GCC Leaders (Optional)**
```
Which speakers can tell me about GCC operations?
```
Expected: Anil Kasalanati, Amod Deshpande, Ryotaro Tsukii

---

## 🎥 4-Minute Demo Script

### 0:00 - 0:15 | Opening
"Hi! This is the DevSparks Networking Copilot - an Agentic AI system built for DevSparks 2026. It helps developers discover relevant speakers, sessions, and networking opportunities using AWS Bedrock and multi-agent orchestration."

### 0:15 - 0:45 | Profile Setup
1. Click "Profile" tab
2. Fill in the demo profile above
3. Click "Save Profile"
4. Say: "The agent now understands my technical background and learning goals."

### 0:45 - 1:30 | Dashboard
1. Click "Dashboard" tab
2. Scroll through recommendations
3. Say: "The agent automatically generates personalized recommendations. Anannya Roy from AWS has a high match score because we share interests in production AI and AWS Bedrock. Sessions are ranked by relevance to my learning goals."

### 1:30 - 3:30 | AI Chat (The Main Event!)

**Question 1 (30 seconds):**
- Type: "Who should I connect with if I work on AI infrastructure?"
- Wait for response
- Say: "The agent understands my intent and recommends AWS and NVIDIA experts who can help with production AI deployment."

**Question 2 (30 seconds):**
- Type: "Which sessions match my interest in multi-agent systems?"
- Wait for response
- Say: "It recommends sessions on Microsoft Agent Framework and the panel on context engineering - exactly what I need."

**Question 3 (60 seconds) - THE WOW MOMENT:**
- Type: "Generate a conversation starter for meeting Anannya Roy"
- Wait for response
- Say: "This is the powerful part - it generates a personalized introduction that mentions her specific session on production observability and asks relevant technical questions about AWS Bedrock. This makes networking at conferences so much easier!"

### 3:30 - 4:00 | Architecture Explanation
Switch to code editor or show architecture:

"Under the hood, this uses:
- **AWS Bedrock** with Claude 3 Sonnet for natural language understanding and reasoning
- **Multi-agent orchestration** - one agent handles intent analysis, another does recommendation scoring
- **Memory store** to track interactions and avoid repeated recommendations
- **Cloud-native architecture** ready to deploy with Lambda, API Gateway, and DynamoDB

It demonstrates key agentic AI patterns: autonomous reasoning, multi-step orchestration, tool use, and context-aware recommendations."

### 4:00 - 4:15 | Closing
"This solves a real problem at tech conferences. With 22+ speakers and 13+ sessions at DevSparks Pune, it's hard to know who to meet. This agentic AI system makes intelligent recommendations and even helps break the ice with personalized conversation starters. It's production-ready, scalable, and showcases the power of AWS Bedrock for building intelligent agents."

---

## 📊 What's in the System

### Real DevSparks 2026 Speakers (12)
✅ Anannya Roy - AWS Developer Advocate (Production AI)
✅ Sunil Patel - NVIDIA Solutions Architect (GenAI Acceleration)
✅ Mohammed Nawaz Shaikh - Microsoft (Multi-Agent Frameworks)
✅ Arsh Goyal - AI & Engineering Influencer
✅ Gaurav Tripathi - Partex.AI CTO (Healthcare AI)
✅ Hiroshi Ito - Loglass CTO (Context Engineering)
✅ Arjun Basu - Rakuten India VP Engineering
✅ Anand Hariharan - Indexnine Technologies (Product AI)
✅ Anil Kasalanati - MetLife (GCC Leadership)
✅ Amod Deshpande - Allvue Systems (GCC Operations)
✅ Ryotaro Tsukii - Tech Japan Lab (GCC Strategy)
✅ Vishal Alhat - AWS Developer Advocate

### Mock Attendees (15)
Regular developers attending the conference with various backgrounds in AI, cloud, and software engineering.

### Real Sessions (8)
✅ From Writing to Directing Code (Arsh Goyal)
✅ Getting Agentic Apps Ready for Production (Anannya Roy)
✅ Building Multi-Agent Workflows with Microsoft (Mohammed Nawaz Shaikh)
✅ Accelerating GenAI with NVIDIA (Sunil Patel)
✅ Context in the Age of AI (Panel)
✅ Sovereign Healthcare AI Case Study (Gaurav Tripathi)
✅ Indian GCCs Shaping Global Enterprise (Panel)
✅ Driving Better Outcomes for Product Teams (Anand Hariharan)

---

## 🎬 Recording Tips

### Setup
- Use a clean browser window (incognito mode)
- Zoom browser to 100% or 110%
- Close unnecessary tabs
- Clear browser console (F12 → Console → Clear)

### Recording Tools
- **macOS**: QuickTime Player (File → New Screen Recording)
- **Windows**: Xbox Game Bar (Win + G)
- **Cross-platform**: OBS Studio (free) or Loom

### Settings
- Resolution: 1080p minimum
- Frame rate: 30fps or 60fps
- Audio: Enable microphone for voiceover

### Pro Tips
1. Test all questions before recording
2. Speak naturally, not from a script
3. Show enthusiasm - this is cool tech!
4. Pause after the conversation starter to highlight it
5. Mention AWS Bedrock, Claude 3 Sonnet, multi-agent orchestration

---

## 📱 Mobile Demo (Optional)

To demo on your phone:

1. Find your local IP:
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

2. Update `frontend/vite.config.js`:
```javascript
server: {
  host: true,  // Add this line
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:3001',
      changeOrigin: true
    }
  }
}
```

3. Restart frontend server
4. Access from phone: `http://YOUR_IP:3000`

---

## 🎯 Key Talking Points

1. **Real event data** - Actual DevSparks 2026 speakers and sessions
2. **Agentic AI** - Autonomous reasoning, not just keyword matching
3. **Multi-agent orchestration** - BedrockAgent + RecommendationEngine working together
4. **AWS Bedrock** - Production AI service with Claude 3 Sonnet
5. **Practical value** - Solves real conference networking challenges
6. **Scalable** - Cloud-native, ready for Lambda + API Gateway + DynamoDB
7. **Memory** - Tracks interactions to avoid repeats and improve over time

---

## 🐛 Troubleshooting

**Chat not formatting properly?**
- Hard refresh: Cmd/Ctrl + Shift + R

**Recommendations not showing?**
- Make sure you saved your profile first
- Check that both servers are running

**Backend not starting?**
- Check port 3001 is available
- Verify dependencies installed: `cd backend && npm install`

**Frontend not connecting?**
- Check backend is running on port 3001
- Verify proxy settings in `vite.config.js`

**Mobile not connecting?**
- Check firewall settings
- Ensure phone and computer on same network
- Try disabling VPN

---

## 📝 Posting Your Demo

### Title Ideas
- "DevSparks Networking Copilot - Agentic AI Demo"
- "AI-Powered Conference Networking with AWS Bedrock"
- "Multi-Agent System for Developer Networking at DevSparks 2026"

### Description Template
```
DevSparks Networking Copilot - An Agentic AI system that augments developer networking intelligence at tech conferences.

Built for DevSparks 2026 using:
✅ AWS Bedrock (Claude 3 Sonnet)
✅ Multi-agent orchestration
✅ React + Node.js
✅ Real event data (22+ speakers, 13+ sessions)

Features:
• Profile-based recommendations
• Natural language AI assistant
• Personalized conversation starters
• Memory-augmented generation
• Production-ready architecture

#AgenticAI #AWS #Bedrock #DevSparks2026 #MultiAgent #AI #MachineLearning
```

### Hashtags
#AgenticAI #AWS #AWSBedrock #DevSparks2026 #MultiAgent #AI #MachineLearning #CloudNative #Serverless #React #NodeJS #ConferenceNetworking

---

## 🚀 Why This Demo Wins

✅ **Real problem** - Conference networking is genuinely hard
✅ **Real data** - Actual DevSparks 2026 speakers and sessions
✅ **Agentic AI** - Shows autonomous reasoning and decision-making
✅ **AWS Bedrock** - Uses production AWS services
✅ **Multi-agent** - Demonstrates orchestration between multiple components
✅ **Practical** - Generates actionable recommendations and conversation starters
✅ **Scalable** - Cloud-native architecture ready for production
✅ **Responsive** - Works on mobile and desktop
✅ **Polished** - Professional UI with great UX

---

## 📚 Additional Resources

- `README.md` - Project overview and setup
- `docs/ARCHITECTURE.md` - Technical architecture details
- `docs/DEMO_SCRIPT.md` - Alternative presentation script
- `backend/data/seed-data.js` - View all speakers and sessions

---

## 🎉 You're Ready!

Open http://localhost:3000 and start recording your demo!

Good luck with DevSparks 2026! 🚀
