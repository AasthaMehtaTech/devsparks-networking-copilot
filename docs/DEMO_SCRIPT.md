# Demo Script for DevSparks 2026

## Opening (30 seconds)

"Hi! I'm demoing an **Agentic AI system that augments developer networking intelligence** at large-scale tech events like DevSparks.

The problem: At conferences with hundreds of attendees and dozens of sessions, developers miss valuable connections because they don't know who to meet or what to attend.

The solution: An AI agent that learns your profile and autonomously recommends relevant people, sessions, and even generates conversation starters."

## Demo Flow (4-5 minutes)

### 1. Profile Setup (45 seconds)

"First, I set up my profile with my skills, interests, and learning goals."

**Actions:**
- Navigate to Profile tab
- Fill in:
  - Skills: "AWS, Python, Machine Learning"
  - Interests: "Agentic AI, Multi-Agent Systems, LLM Infrastructure"
  - Learning Goals: "Production AI, AWS Bedrock"
- Click Save

"The agent now understands my technical background and what I want to learn."

### 2. Dashboard Recommendations (60 seconds)

"The agent immediately generates personalized recommendations."

**Actions:**
- Navigate to Dashboard tab
- Point out:
  - **People recommendations**: "Sarah Chen - AI Infrastructure Engineer, 8 point match"
  - **Session recommendations**: "Building Production-Ready AI Agents with AWS Bedrock"
  - **Reminders**: Upcoming sessions

"Notice the scoring system - the agent ranks recommendations by relevance to my profile. Sarah has overlapping skills in AWS and ML, plus she works on AI infrastructure which aligns with my interests."

### 3. AI Chat Assistant (90 seconds)

"Now the powerful part - natural language interaction."

**Actions:**
- Navigate to Chat tab
- Type: "Who should I connect with if I work on AI infrastructure?"
- Show agent response with recommendations
- Type: "Which session matches my interest in agentic AI?"
- Show session recommendations
- Type: "Generate a conversation starter for meeting Sarah Chen"
- Show personalized introduction message

"The agent understands intent, retrieves relevant data, and formats responses naturally. It's not just keyword matching - it's reasoning about my goals and the event context."

### 4. Architecture Explanation (60 seconds)

"Under the hood, this is a **multi-agent agentic system** built on AWS."

**Show architecture diagram or explain:**

"When you ask a question:
1. **AWS Bedrock** (Claude 3 Sonnet) analyzes your intent
2. The **Agent Orchestrator** coordinates the workflow
3. The **Recommendation Engine** scores and ranks results
4. **Memory Store** tracks your interactions to avoid repeats
5. Bedrock formats the response naturally

This demonstrates key agentic AI patterns:
- Intent classification and reasoning
- Multi-step workflow orchestration
- Tool use (calling backend actions)
- Memory-augmented generation
- Autonomous decision-making"

## Closing (30 seconds)

"This system solves a real problem at tech conferences - helping developers make meaningful connections efficiently.

It showcases production-ready agentic AI:
- AWS Bedrock for reasoning
- Multi-agent orchestration
- Context-aware recommendations
- Natural language interaction

The architecture is cloud-native and scalable - ready to deploy with Lambda, API Gateway, and DynamoDB.

Questions?"

## Key Talking Points

✅ **Agentic AI**: Autonomous reasoning and decision-making  
✅ **Multi-step orchestration**: Intent → Retrieval → Scoring → Formatting  
✅ **AWS Bedrock**: Production LLM service  
✅ **Real-world application**: Solves actual conference pain point  
✅ **Scalable architecture**: Cloud-native, serverless-ready  

## Questions to Anticipate

**Q: Why not just use a simple recommendation algorithm?**  
A: The agent provides natural language interaction, understands nuanced queries, and generates personalized content like conversation starters. It's not just matching - it's reasoning.

**Q: How does memory work?**  
A: Every interaction is stored with context. The agent uses this to avoid repeated recommendations and understand user preferences over time.

**Q: What makes this "agentic"?**  
A: The agent autonomously decides workflows, calls tools, maintains context, and reasons about user intent. It's not following a fixed script - it's making decisions.

**Q: How would you scale this?**  
A: Replace in-memory stores with DynamoDB, deploy backend as Lambda functions, use API Gateway for endpoints, and CloudFront for frontend. All AWS-managed services.
