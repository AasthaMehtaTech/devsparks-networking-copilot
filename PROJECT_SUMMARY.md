# DevSparks Networking Copilot - Project Summary

## 🎯 What Is This?

An **Agentic AI system** built for DevSparks 2026 that helps developers discover relevant speakers, sessions, and networking opportunities at tech conferences using AWS Bedrock and multi-agent orchestration.

## ✨ Key Features

### 1. Smart Recommendations
- Analyzes your profile (skills, interests, learning goals)
- Recommends relevant speakers and attendees
- Suggests sessions aligned with your interests
- Ranks everything by relevance score

### 2. AI Chat Assistant
- Natural language interaction
- Understands intent (find people, find sessions, conversation starters)
- Powered by AWS Bedrock (Claude 3 Sonnet in production)
- Context-aware responses

### 3. Personalized Conversation Starters
- Generates custom introductions for each speaker
- References their specific sessions and expertise
- Makes networking easier and less awkward

### 4. Memory & Context
- Tracks your interactions
- Avoids repeated recommendations
- Improves over time

## 📊 What's Inside

### Real Data
- **12 actual DevSparks 2026 speakers** (AWS, NVIDIA, Microsoft, etc.)
- **8 real sessions** from the event agenda
- **15 mock attendees** (developers with various backgrounds)

### Tech Stack
- **Frontend**: React + Vite (responsive, modern UI)
- **Backend**: Node.js + Express (REST API)
- **AI**: AWS Bedrock (Claude 3 Sonnet) or Mock mode
- **Architecture**: Multi-agent orchestration pattern

## 🚀 Quick Start

```bash
# Install
npm run install:all

# Run (2 terminals)
cd backend && npm run dev
cd frontend && npm run dev

# Visit
http://localhost:3000
```

## 🎬 Demo in 4 Minutes

1. **Profile Setup** (30s) - Add your skills and interests
2. **Dashboard** (45s) - See AI recommendations
3. **Chat** (2m) - Ask questions:
   - "Who should I connect with if I work on AI infrastructure?"
   - "Which sessions match my interest in multi-agent systems?"
   - "Generate a conversation starter for meeting Anannya Roy"
4. **Architecture** (30s) - Explain the agentic AI system

See **[DEMO_GUIDE.md](./DEMO_GUIDE.md)** for complete script.

## 🏗️ Architecture Highlights

### Multi-Agent Orchestration
```
User Input
    ↓
AgentOrchestrator (coordinates workflow)
    ↓
    ├─→ BedrockAgent (intent analysis, reasoning)
    └─→ RecommendationEngine (scoring, matching)
    ↓
MemoryStore (context, history)
    ↓
Response
```

### Agentic AI Patterns
- **Intent Classification**: Understands what user wants
- **Multi-Step Reasoning**: Coordinates multiple operations
- **Tool Use**: Calls backend functions
- **Memory-Augmented**: Uses history for better responses
- **Autonomous**: Makes decisions without fixed scripts

## 📱 Production Ready

### Current (Demo)
- In-memory storage
- Mock AI responses (no AWS needed)
- Single server deployment

### Production Path
- **DynamoDB**: User profiles, history
- **Lambda**: Serverless agent execution
- **API Gateway**: REST endpoints
- **S3 + CloudFront**: Frontend hosting
- **AWS Bedrock**: Real LLM reasoning

## 🎯 Why This Wins

✅ **Solves real problem** - Conference networking is hard  
✅ **Real event data** - Actual DevSparks 2026 content  
✅ **Agentic AI** - Autonomous reasoning, not keyword matching  
✅ **AWS Bedrock** - Production AI service  
✅ **Multi-agent** - Demonstrates orchestration  
✅ **Practical** - Generates actionable recommendations  
✅ **Scalable** - Cloud-native architecture  
✅ **Polished** - Professional, responsive UI  

## 📚 Documentation

- **[README.md](./README.md)** - Project overview
- **[DEMO_GUIDE.md](./DEMO_GUIDE.md)** - Complete demo script
- **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - Technical details
- **[docs/DEMO_SCRIPT.md](./docs/DEMO_SCRIPT.md)** - Presentation script

## 🎓 Learning Outcomes

This project demonstrates:
- Building agentic AI systems
- Multi-agent orchestration patterns
- AWS Bedrock integration
- Cloud-native architecture
- Production AI best practices
- Responsive web development
- Natural language processing
- Recommendation algorithms

## 🚀 Next Steps

1. **Demo**: Record your 4-minute demo video
2. **Deploy**: Deploy to AWS (Lambda + API Gateway + DynamoDB)
3. **Extend**: Add more features:
   - QR code networking
   - LinkedIn integration
   - Session reminders
   - Real-time updates
   - Multi-language support

## 📞 Support

- Check **[DEMO_GUIDE.md](./DEMO_GUIDE.md)** for troubleshooting
- Review **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** for technical details
- See example queries in the chat welcome message

---

**Built for DevSparks 2026 Pune • February 28, 2026**

An agentic AI system that makes conference networking intelligent, personalized, and effortless.
