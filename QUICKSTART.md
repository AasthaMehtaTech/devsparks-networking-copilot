# Quick Start Guide - Demo Video Ready

## Step 1: Install Dependencies (2 minutes)

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

## Step 2: Configure Backend (30 seconds)

```bash
# Create .env file (we'll use mock mode for demo)
cp backend/.env.example backend/.env
```

The app will work in mock mode without AWS credentials for demo purposes.

## Step 3: Start Backend (Terminal 1)

```bash
cd backend
npm run dev
```

Wait for: `🚀 Backend running on http://localhost:3001`

## Step 4: Start Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

Wait for: `Local: http://localhost:3000`

## Step 5: Open Browser

Visit: **http://localhost:3000**

## Demo Flow for Video

### Scene 1: Profile Setup (30 seconds)
1. Click "Profile" tab
2. Fill in:
   - Name: "Alex Developer"
   - Skills: "AWS, Python, Machine Learning, React"
   - Interests: "Agentic AI, Multi-Agent Systems, LLM Infrastructure"
   - Tech Stack: "AWS Bedrock, Lambda, DynamoDB, Node.js"
   - Learning Goals: "Production AI, AWS Bedrock, Multi-agent orchestration"
3. Click "Save Profile"

### Scene 2: Dashboard (45 seconds)
1. Click "Dashboard" tab
2. Show:
   - People recommendations (Sarah Chen, Marcus Johnson, Priya Patel)
   - Session recommendations (AWS Bedrock session, Multi-Agent patterns)
   - Reminders
3. Highlight the match scores and relevant skills

### Scene 3: AI Chat (60 seconds)
1. Click "AI Assistant" tab
2. Type: "Who should I connect with if I work on AI infrastructure?"
3. Wait for response, show recommendations
4. Type: "Which session matches my interest in agentic AI?"
5. Show session recommendations
6. Type: "Generate a conversation starter for meeting Sarah Chen"
7. Show personalized message

### Scene 4: Explain Architecture (30 seconds)
- Show the code structure in your editor
- Mention: "Built with AWS Bedrock, multi-agent orchestration, React frontend"
- Highlight the agentic AI patterns

## Troubleshooting

**Port already in use?**
```bash
# Change ports in backend/server.js (line 8) and frontend/vite.config.js (line 6)
```

**Dependencies not installing?**
```bash
# Make sure you have Node.js 18+ installed
node --version
```

**Frontend not connecting to backend?**
- Make sure backend is running on port 3001
- Check browser console for errors

## Recording Tips

1. Use a clean browser window (incognito mode)
2. Zoom browser to 100% or 110% for readability
3. Close unnecessary tabs
4. Use a screen recorder like:
   - macOS: QuickTime Player (File → New Screen Recording)
   - OBS Studio (free, cross-platform)
   - Loom (easy, cloud-based)
5. Record in 1080p for best quality
6. Add voiceover explaining the agentic AI architecture

## Video Script

"This is an Agentic AI system for developer networking at tech conferences.

First, I set up my profile with skills and interests. [Show profile setup]

The AI agent immediately generates personalized recommendations - people to meet and sessions to attend, ranked by relevance. [Show dashboard]

Now the powerful part - natural language interaction. I can ask who to connect with, which sessions to attend, and even get conversation starters. [Show chat]

Under the hood, this uses AWS Bedrock for reasoning, multi-agent orchestration, and memory to avoid repeated recommendations. It's a production-ready agentic AI system."
