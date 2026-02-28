# 🚀 DevSparks Networking Copilot

An **Agentic AI system** that augments developer networking intelligence at large-scale tech events.

Built for DevSparks 2026 using AWS Bedrock, this copilot helps developers discover relevant people, sessions, and networking opportunities through intelligent recommendations and conversational AI.

## Architecture

**Cloud-Native Agentic System:**
- **Frontend**: React + Vite (modern, fast UI)
- **Backend**: Node.js + Express (API orchestration)
- **AI Agent Layer**: AWS Bedrock (Claude 3 Sonnet for reasoning)
- **Memory**: In-memory store (production: DynamoDB)

## Features

### 1. Networking Discovery
- Profile-based recommendations
- Skill and interest matching
- Session alignment with learning goals
- Personalized suggestions

### 2. AI Networking Assistant
- Natural language queries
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
- Real-time updates

## Quick Start

### Prerequisites
- Node.js 18+
- AWS account with Bedrock access
- AWS credentials configured

### Installation

```bash
# Install all dependencies
npm run install:all

# Configure AWS credentials
cp backend/.env.example backend/.env
# Edit backend/.env with your AWS credentials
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

Visit `http://localhost:3000`

## AWS Bedrock Setup

1. Enable AWS Bedrock in your region (us-east-1 recommended)
2. Request access to Claude 3 Sonnet model
3. Configure credentials in `backend/.env`:

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
```

## Usage Flow

1. **Set up profile**: Add skills, interests, tech stack, learning goals
2. **View dashboard**: See AI-generated recommendations
3. **Chat with AI**: Ask natural language questions like:
   - "Who should I connect with if I work on AI infrastructure?"
   - "Which session matches my interest in agentic AI?"
   - "Generate a conversation starter for meeting Sarah Chen"

## Agent Architecture

```
User Query → Intent Analysis (Bedrock) → Recommendation Engine → Response Formatting → User
                                              ↓
                                        Memory Store
```

### Key Components

- **BedrockAgent**: LLM reasoning and intent classification
- **RecommendationEngine**: Scoring and matching algorithm
- **AgentOrchestrator**: Multi-step workflow coordination
- **MemoryStore**: Interaction history and context

## Production Deployment

For production, replace in-memory stores with:
- **DynamoDB**: User profiles, networking history
- **Lambda**: Serverless agent execution
- **API Gateway**: RESTful endpoints
- **S3 + CloudFront**: Frontend hosting

## Demo Script

1. Show profile setup with developer interests
2. Display AI-generated recommendations
3. Chat: "Who should I meet if I work on serverless AI?"
4. Show conversation starter generation
5. Explain agentic architecture and AWS Bedrock integration

## Why This Wins

✅ Real-world agentic AI application  
✅ Multi-step reasoning and orchestration  
✅ AWS Bedrock integration  
✅ Production-ready architecture  
✅ Solves actual conference pain point  

## License

MIT
