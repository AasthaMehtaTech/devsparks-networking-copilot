---
inclusion: auto
---

# DevSparks Networking Copilot - Project Context

## Project Overview

This is an **Agentic AI system** for conference networking built for DevSparks 2026 Pune. It helps developers discover relevant speakers, sessions, and networking opportunities through intelligent recommendations and conversational AI.

## Key Technologies

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **AI**: AWS Bedrock (Claude 3 Sonnet) with mock mode for demo
- **Architecture**: Multi-agent orchestration pattern
- **Deployment**: Cloud-native (AWS Lambda, API Gateway, DynamoDB)

## Project Structure

```
devsparks-networking-copilot/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProfileSetup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── ChatInterface.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── agent/
│   │   ├── orchestrator.js
│   │   ├── bedrock-agent.js
│   │   ├── mock-bedrock.js
│   │   └── recommendation-engine.js
│   ├── routes/
│   │   ├── agent.js
│   │   ├── profile.js
│   │   └── networking.js
│   ├── services/
│   │   ├── profile.js
│   │   ├── memory.js
│   │   └── networking.js
│   ├── data/
│   │   └── seed-data.js
│   ├── server.js
│   └── package.json
├── docs/
│   ├── ARCHITECTURE.md
│   └── DEMO_SCRIPT.md
├── .kiro/
│   └── steering/
│       ├── development-standards.md
│       ├── react-best-practices.md
│       ├── agentic-ai-patterns.md
│       └── project-context.md
├── START_HERE.md
├── DEMO_GUIDE.md
├── PROJECT_SUMMARY.md
├── DEPLOYMENT.md
└── README.md
```

## Core Features

### 1. Profile-Based Recommendations
- Users input skills, interests, tech stack, learning goals
- System generates personalized speaker and session recommendations
- Scoring algorithm ranks by relevance

### 2. AI Chat Assistant
- Natural language interaction
- Intent classification (find people, find sessions, conversation starters)
- Context-aware responses
- Powered by AWS Bedrock or mock agent

### 3. Conversation Starters
- Generates personalized introductions for each speaker
- References their specific sessions and expertise
- Makes networking easier and less awkward

### 4. Memory & Context
- Tracks user interactions
- Avoids repeated recommendations
- Maintains conversation history

## Data Model

### User Profile
```javascript
{
  id: 'user_123',
  name: 'Alex Developer',
  skills: ['AWS Bedrock', 'Python', 'React'],
  interests: ['Agentic AI', 'Production AI'],
  techStack: ['AWS', 'Lambda', 'DynamoDB'],
  learningGoals: ['Multi-agent orchestration']
}
```

### Speaker/Attendee
```javascript
{
  id: 'att_001',
  name: 'Anannya Roy',
  role: 'Developer Advocate, Gen AI',
  company: 'AWS',
  skills: ['AWS Bedrock', 'Agentic AI'],
  interests: ['Production AI', 'Observability'],
  expertise: 'AI Infrastructure',
  bio: 'Expert in production-ready agentic apps'
}
```

### Session
```javascript
{
  id: 'sess_001',
  title: 'Getting Agentic Apps Ready for Production',
  speaker: 'Anannya Roy',
  time: '12:05 PM',
  topics: ['Agentic AI', 'Production AI', 'Observability'],
  track: 'Tech Deep Dive',
  description: 'Learn to trace decisions, evaluate behavior...'
}
```

## API Endpoints

### Profile Management
- `POST /api/profile` - Create/update user profile
- `GET /api/profile/:userId` - Get user profile

### Agent Interaction
- `POST /api/agent/chat` - Send message to AI agent
- `POST /api/agent/recommend` - Get recommendations

### Networking
- `GET /api/networking/history/:userId` - Get networking history
- `POST /api/networking/connection` - Record connection

## Agent Architecture

### Multi-Agent System
```
User Input
    ↓
AgentOrchestrator (coordinates workflow)
    ↓
    ├─→ BedrockAgent (intent analysis, reasoning)
    │   - analyzeIntent()
    │   - generateResponse()
    │   - formatRecommendations()
    │
    └─→ RecommendationEngine (scoring, matching)
        - findRelevantPeople()
        - findRelevantSessions()
        - calculateScore()
    ↓
MemoryStore (context, history)
    ↓
Response
```

### Intent Types
- `find_people` - User wants to discover relevant attendees
- `find_sessions` - User wants session recommendations
- `conversation_starter` - User wants help with introductions
- `general_query` - General questions about the event

## Scoring Algorithm

### Person Matching
```javascript
score = 0
+ (2 points × matching skills)
+ (3 points × matching interests)
+ (5 points × exact expertise match)
```

### Session Matching
```javascript
score = 0
+ (3 points × matching topics with interests)
+ (4 points × matching topics with learning goals)
+ (5 points × exact topic match from criteria)
```

## Mock vs Production Mode

### Mock Mode (Current)
- No AWS credentials needed
- Deterministic responses for demo
- Pattern-based intent classification
- In-memory storage

### Production Mode
- AWS Bedrock with Claude 3 Sonnet
- LLM-powered intent analysis
- DynamoDB for persistence
- CloudWatch for monitoring

## Real Event Data

### Speakers (12)
- Anannya Roy (AWS) - Production AI
- Sunil Patel (NVIDIA) - GenAI Acceleration
- Mohammed Nawaz Shaikh (Microsoft) - Multi-Agent Frameworks
- Arsh Goyal - AI & Engineering Influencer
- Gaurav Tripathi (Partex.AI) - Healthcare AI
- Hiroshi Ito (Loglass) - Context Engineering
- Arjun Basu (Rakuten India) - VP Engineering
- Anand Hariharan (Indexnine) - Product AI
- Anil Kasalanati (MetLife) - GCC Leadership
- Amod Deshpande (Allvue Systems) - GCC Operations
- Ryotaro Tsukii (Tech Japan Lab) - GCC Strategy
- Vishal Alhat (AWS) - Developer Advocate

### Sessions (8)
- From Writing to Directing Code
- Getting Agentic Apps Ready for Production
- Building Multi-Agent Workflows with Microsoft
- Accelerating GenAI with NVIDIA
- Context in the Age of AI (Panel)
- Sovereign Healthcare AI Case Study
- Indian GCCs Shaping Global Enterprise
- Driving Better Outcomes for Product Teams

## Development Workflow

### Running Locally
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm run dev
```

### Making Changes
1. Backend changes auto-reload (node --watch)
2. Frontend changes hot-reload (Vite HMR)
3. No restart needed for most changes

### Testing
- Manual testing via UI at http://localhost:3000
- Use demo profile from DEMO_GUIDE.md
- Test all intent types in chat

## Common Tasks

### Adding a New Speaker
Edit `backend/data/seed-data.js`:
```javascript
export const attendees = [
  // ... existing speakers
  {
    id: 'att_013',
    name: 'New Speaker',
    role: 'Title',
    company: 'Company',
    skills: ['Skill1', 'Skill2'],
    interests: ['Interest1'],
    expertise: 'Expertise Area',
    bio: 'Short bio'
  }
];
```

### Adding a New Session
Edit `backend/data/seed-data.js`:
```javascript
export const sessions = [
  // ... existing sessions
  {
    id: 'sess_009',
    title: 'Session Title',
    speaker: 'Speaker Name',
    time: '3:00 PM',
    topics: ['Topic1', 'Topic2'],
    track: 'Track Name',
    description: 'Session description'
  }
];
```

### Modifying Scoring Algorithm
Edit `backend/agent/recommendation-engine.js`:
```javascript
calculatePersonScore(person, userSkills, userInterests, criteria) {
  let score = 0;
  // Modify scoring logic here
  return score;
}
```

### Adding New Intent Type
1. Add to `backend/agent/mock-bedrock.js` in `analyzeIntent()`
2. Add handler in `backend/agent/orchestrator.js`
3. Test in chat interface

## Design System

### Colors
- Primary: #667eea (purple-blue)
- Secondary: #764ba2 (purple)
- Text: #333 (dark gray)
- Light text: #666 (medium gray)
- Border: #e0e0e0 (light gray)
- Background: #f9f9f9 (off-white)

### Typography
- Font: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- Headings: Bold, larger sizes
- Body: Regular, 1rem
- Small text: 0.9rem

### Spacing
- Small: 8px
- Medium: 15px
- Large: 30px
- Section gap: 20px

## Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1199px
- Desktop: ≥ 1200px

## Documentation

### For Users
- START_HERE.md - Quick start guide
- DEMO_GUIDE.md - Complete demo script
- PROJECT_SUMMARY.md - High-level overview

### For Developers
- README.md - Full project documentation
- docs/ARCHITECTURE.md - Technical architecture
- DEPLOYMENT.md - Production deployment

### For Steering
- development-standards.md - Code standards
- react-best-practices.md - React patterns
- agentic-ai-patterns.md - AI agent patterns
- project-context.md - This file

## Important Notes

### When Working on This Project

1. **Mock Mode**: Currently in mock mode - no AWS credentials needed
2. **Real Data**: Uses actual DevSparks 2026 speakers and sessions
3. **Demo Focus**: Optimized for 4-minute demo presentations
4. **Production Ready**: Architecture ready for AWS deployment
5. **Responsive**: Works on mobile, tablet, desktop

### What NOT to Change

- Core agent architecture (orchestrator pattern)
- Scoring algorithm logic (without testing)
- Real speaker/session data (keep accurate)
- API endpoint structure (frontend depends on it)
- File organization (documented in guides)

### What's Safe to Modify

- UI styling and layout
- Mock agent responses
- Seed data (add more attendees/sessions)
- Recommendation limits (currently top 5)
- Chat welcome messages
- Error messages

## Quick Reference

### Start Servers
```bash
npm run install:all  # First time only
cd backend && npm run dev
cd frontend && npm run dev
```

### Demo Profile
```
Name: Alex Developer
Skills: AWS Bedrock, Python, Multi-Agent Systems, React
Interests: Agentic AI, Production AI, Multi-Agent Orchestration
Tech Stack: AWS Bedrock, Lambda, DynamoDB, NVIDIA DGX
Learning Goals: Production-ready agentic apps, Multi-agent frameworks
```

### Demo Questions
1. "Who should I connect with if I work on AI infrastructure?"
2. "Which sessions match my interest in multi-agent systems?"
3. "Generate a conversation starter for meeting Anannya Roy"

---

**Remember**: This is a demo application showcasing agentic AI patterns. Prioritize clarity, maintainability, and demo-readiness over complex features.
