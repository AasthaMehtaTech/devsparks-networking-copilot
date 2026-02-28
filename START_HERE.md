# 👋 Welcome to DevSparks Networking Copilot!

## 🚀 You're All Set!

Both servers are running:
- ✅ Backend: http://localhost:3001
- ✅ Frontend: http://localhost:3000

**Open http://localhost:3000 in your browser to start!**

---

## 📖 Quick Navigation

### For Demo/Presentation
👉 **[DEMO_GUIDE.md](./DEMO_GUIDE.md)** - Complete 4-minute demo script with copy-paste questions

### For Understanding the Project
👉 **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - High-level overview of what this is and why it matters

### For Technical Details
👉 **[README.md](./README.md)** - Full project documentation
👉 **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - Technical architecture

### For Deployment
👉 **[DEPLOYMENT.md](./DEPLOYMENT.md)** - How to deploy to production (AWS, Vercel, Docker)

---

## 🎬 Ready to Demo?

### Quick Demo (4 minutes)
Follow **DEMO_GUIDE.md** for core features

### Complete Demo (6-8 minutes)
Follow **DEMO_COMPLETE_GUIDE.md** for all features including MCP, Hooks, and social integration

### Demo Steps (5 minutes)

### 1. Open the App
Visit: http://localhost:3000

### 2. Use This Profile
```
Name: Alex Developer
Skills: AWS Bedrock, Python, Multi-Agent Systems, React, NVIDIA CUDA
Interests: Agentic AI, Production AI, Multi-Agent Orchestration, AI Observability
Tech Stack: AWS Bedrock, Lambda, DynamoDB, NVIDIA DGX, Microsoft Azure
Learning Goals: Production-ready agentic apps, Multi-agent frameworks, AI observability
```

### 3. Try These Questions

**Dashboard Tab:**
- See AI-generated recommendations for speakers and sessions

**AI Assistant Tab:**
1. "Who should I connect with if I work on AI infrastructure?"
2. "Which sessions match my interest in multi-agent systems?"
3. "Generate a conversation starter for meeting Anannya Roy" ⭐ WOW MOMENT

---

## 🎯 What Makes This Special?

✅ **Real DevSparks 2026 data** - 12 actual speakers, 8 real sessions
✅ **Agentic AI** - Autonomous reasoning, not keyword matching
✅ **Multi-agent orchestration** - Multiple AI components working together
✅ **AWS Bedrock ready** - Production AI service (currently in mock mode)
✅ **Fully responsive** - Works on mobile, tablet, desktop
✅ **Production-ready architecture** - Cloud-native, scalable

---

## 📊 What's Inside?

### Real Speakers (12)
- Anannya Roy (AWS)
- Sunil Patel (NVIDIA)
- Mohammed Nawaz Shaikh (Microsoft)
- Arsh Goyal (AI Influencer)
- Gaurav Tripathi (Healthcare AI)
- And 7 more...

### Real Sessions (8)
- Getting Agentic Apps Ready for Production
- Building Multi-Agent Workflows with Microsoft
- Accelerating GenAI with NVIDIA
- Context in the Age of AI (Panel)
- And 4 more...

### Mock Attendees (15)
- Developers with various backgrounds
- Different expertise areas
- Realistic profiles for testing

---

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite (fast build tool)
- Modern CSS (responsive, animated)

**Backend:**
- Node.js + Express
- REST API
- In-memory storage (demo mode)

**AI Layer:**
- AWS Bedrock (Claude 3 Sonnet) - production
- Mock agent (demo mode) - currently active
- Multi-agent orchestration
- Memory management

---

## 🎥 Recording Your Demo?

1. **Setup**: Clean browser, 100% zoom, close extra tabs
2. **Tool**: QuickTime (Mac), OBS Studio, or Loom
3. **Quality**: 1080p, 30fps minimum
4. **Duration**: 4 minutes ideal
5. **Script**: See [DEMO_GUIDE.md](./DEMO_GUIDE.md)

### Key Talking Points
- "Agentic AI system for conference networking"
- "Uses AWS Bedrock for natural language understanding"
- "Multi-agent orchestration pattern"
- "Generates personalized conversation starters"
- "Production-ready, cloud-native architecture"

---

## 🐛 Troubleshooting

**App not loading?**
- Check both servers are running (see terminal output)
- Try hard refresh: Cmd/Ctrl + Shift + R

**Recommendations not showing?**
- Make sure you saved your profile first
- Click "Dashboard" tab after saving

**Chat not working?**
- Profile must be saved first
- Check backend terminal for errors

**Need to restart?**
```bash
# Stop servers (Ctrl+C in each terminal)
# Then restart:
cd backend && npm run dev
cd frontend && npm run dev
```

---

## 📱 Want to Demo on Mobile?

1. Find your IP: `ifconfig | grep "inet " | grep -v 127.0.0.1`
2. Edit `frontend/vite.config.js`: Add `host: true` to server config
3. Restart frontend
4. Visit from phone: `http://YOUR_IP:3000`

---

## 🚀 Next Steps

### For Demo
1. ✅ Servers are running
2. Open http://localhost:3000
3. Follow [DEMO_GUIDE.md](./DEMO_GUIDE.md)
4. Record your demo
5. Post with hashtags: #AgenticAI #AWS #DevSparks2026

### For Development
1. Explore the code in `backend/` and `frontend/`
2. Read [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
3. Try modifying recommendations in `backend/agent/recommendation-engine.js`
4. Add more speakers in `backend/data/seed-data.js`

### For Production
1. Read [DEPLOYMENT.md](./DEPLOYMENT.md)
2. Set up AWS account
3. Enable AWS Bedrock
4. Deploy to Lambda + API Gateway + DynamoDB

---

## 💡 Pro Tips

1. **The conversation starter is your wow moment** - pause and highlight it!
2. **Mention AWS Bedrock** - shows you're using production AI services
3. **Explain multi-agent orchestration** - demonstrates advanced architecture
4. **Show the responsive design** - resize browser or demo on mobile
5. **Talk about scalability** - mention Lambda, DynamoDB, CloudFront

---

## 📚 Documentation Structure

```
├── START_HERE.md (you are here!)
├── DEMO_GUIDE.md (complete demo script)
├── PROJECT_SUMMARY.md (high-level overview)
├── README.md (full documentation)
├── DEPLOYMENT.md (production deployment)
└── docs/
    ├── ARCHITECTURE.md (technical details)
    └── DEMO_SCRIPT.md (alternative script)
```

---

## 🎉 You're Ready!

Everything is set up and running. Just open http://localhost:3000 and start exploring!

**Questions?** Check the relevant documentation file above.

**Ready to demo?** Go to [DEMO_GUIDE.md](./DEMO_GUIDE.md)

**Good luck with DevSparks 2026!** 🚀

---

Built with ❤️ for DevSparks 2026 Pune • February 28, 2026
