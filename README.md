# 🚀 DevSparks Networking Copilot

An **Agentic AI system** that augments developer networking intelligence at tech conferences.

Built for **DevSparks 2026 Pune** using AWS Bedrock, this copilot helps developers discover relevant speakers, sessions, and networking opportunities through intelligent recommendations and conversational AI.

## 🎯 Features

### 1. Networking Discovery
- Profile-based recommendations for speakers and attendees
- Skill and interest matching algorithm
- Session alignment with learning goals
- Personalized networking suggestions

### 2. AI Networking Assistant
- Natural language queries powered by AWS Bedrock
- Intent analysis and reasoning
- Conversation starter generation
- Context-aware responses

### 3. Interaction Memory
- Tracks networking history
- Avoids repeated recommendations
- Improves suggestions over time
- Maintains conversational context

### 4. Event Dashboard
- Recommended people to meet
- Suggested sessions to attend
- Networking reminders
- Match scores and relevance ranking

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install all dependencies
npm run install:all

# Or install individually
npm install
cd backend && npm install
cd ../frontend && npm install
```

### Run Development

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

Visit **http://localhost:3000**

## 📊 Demo Data

The app includes:
- **12 real DevSparks 2026 speakers** (Anannya Roy, Sunil Patel, Mohammed Nawaz Shaikh, etc.)
- **15 mock attendees** (developers with various backgrounds)
- **8 actual sessions** from the DevSparks 2026 agenda
- Mock AI responses (no AWS credentials needed for demo)

## 🎬 Demo Guides

### Quick Demo (4 minutes)
**[DEMO_GUIDE.md](./DEMO_GUIDE.md)** - Core features demo
- Profile setup
- Dashboard recommendations
- AI chat assistant
- Architecture explanation

### Complete Demo (6-8 minutes)
**[DEMO_COMPLETE_GUIDE.md](./DEMO_COMPLETE_GUIDE.md)** - Full feature showcase
- All core features
- Social integration (LinkedIn, GitHub, Connect)
- MCP and Hooks demonstration
- Advanced workflows

### Quick Demo Questions

1. "Who should I connect with if I work on AI infrastructure?"
2. "Which sessions match my interest in multi-agent systems?"
3. "Generate a conversation starter for meeting Anannya Roy"

### New Social Features

- **LinkedIn Integration**: Copy personalized connection messages
- **GitHub Search**: Find profiles and view technical work
- **Connection Tracking**: Track who you've connected with
- **Automated Workflows**: Hooks for follow-ups and profile enhancement

## 🏗️ Architecture

**Cloud-Native Agentic System:**
- **Frontend**: React + Vite (modern, fast UI)
- **Backend**: Node.js + Express (API orchestration)
- **AI Agent Layer**: AWS Bedrock (Claude 3 Sonnet for reasoning)
- **Memory**: In-memory store (production: DynamoDB)

### Agent Components

- **BedrockAgent**: LLM reasoning and intent classification
- **RecommendationEngine**: Scoring and matching algorithm
- **AgentOrchestrator**: Multi-step workflow coordination
- **MemoryStore**: Interaction history and context

See **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** for detailed architecture.

## 🔧 Configuration

### Mock Mode (Default)
The app runs in mock mode by default - no AWS credentials needed!

### AWS Bedrock Mode
To use real AWS Bedrock:

1. Configure credentials in `backend/.env`:
```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
USE_MOCK=false
```

2. Enable AWS Bedrock in your region
3. Request access to Claude 3 Sonnet model

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🚀 Production Deployment

For production, replace in-memory stores with:
- **DynamoDB**: User profiles, networking history
- **Lambda**: Serverless agent execution
- **API Gateway**: RESTful endpoints
- **S3 + CloudFront**: Frontend hosting

## 🎯 Why This Wins

✅ **Real problem** - Conference networking is genuinely hard  
✅ **Real data** - Actual DevSparks 2026 speakers and sessions  
✅ **Agentic AI** - Autonomous reasoning and decision-making  
✅ **AWS Bedrock** - Production AI service  
✅ **Multi-agent** - Demonstrates orchestration patterns  
✅ **Practical** - Generates actionable recommendations  
✅ **Scalable** - Cloud-native architecture  
✅ **Polished** - Professional UI with great UX  

## 📚 Documentation

- **[DEMO_GUIDE.md](./DEMO_GUIDE.md)** - Complete demo guide
- **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - Technical architecture
- **[docs/DEMO_SCRIPT.md](./docs/DEMO_SCRIPT.md)** - Presentation script

## 🤝 Contributing

This is a demo project for DevSparks 2026. Feel free to fork and adapt for your own events!

## 📄 License

MIT

---

Built with ❤️ for DevSparks 2026 Pune • February 28, 2026
