# Architecture Overview

## System Design

The DevSparks Networking Copilot follows a **cloud-native agentic architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│  React + Vite │ Profile Setup │ Dashboard │ Chat Interface  │
└────────────────────────┬────────────────────────────────────┘
                         │ REST API
┌────────────────────────▼────────────────────────────────────┐
│                      Backend API                             │
│  Express │ Routes │ Services │ Data Layer                   │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│                   Agent Orchestrator                         │
│  Intent Analysis │ Workflow Coordination │ Memory           │
└─────────┬──────────────────────────────────────────────────┘
          │
    ┌─────┴─────┐
    │           │
┌───▼───┐   ┌───▼──────────────┐
│Bedrock│   │Recommendation    │
│Agent  │   │Engine            │
└───────┘   └──────────────────┘
```

## Agent Layer Components

### 1. BedrockAgent
- **Purpose**: LLM reasoning and natural language understanding
- **Model**: Claude 3 Sonnet via AWS Bedrock
- **Responsibilities**:
  - Intent classification
  - Response generation
  - Conversation starter creation
  - Recommendation formatting

### 2. RecommendationEngine
- **Purpose**: Matching and scoring algorithm
- **Responsibilities**:
  - People recommendations based on skills/interests
  - Session recommendations based on goals
  - Scoring algorithm for relevance
  - Reminder generation

### 3. AgentOrchestrator
- **Purpose**: Multi-step workflow coordination
- **Responsibilities**:
  - Route requests to appropriate handlers
  - Coordinate between Bedrock and recommendation engine
  - Manage conversation context
  - Store interactions in memory

### 4. MemoryStore
- **Purpose**: Interaction history and context
- **Responsibilities**:
  - Store user interactions
  - Track networking connections
  - Avoid repeated recommendations
  - Provide context for agent reasoning

## Data Flow

### Recommendation Flow
```
User Profile → RecommendationEngine → Scoring → Ranked Results → Dashboard
```

### Chat Flow
```
User Message → Intent Analysis (Bedrock) → Handler Selection → 
  → Recommendation/Generation → Response Formatting → User
```

### Memory Flow
```
Every Interaction → MemoryStore → Context for Future Requests
```

## Production Architecture (AWS)

```
CloudFront + S3 (Frontend)
         ↓
API Gateway (REST API)
         ↓
Lambda (Backend + Agent)
         ↓
    ┌────┴────┐
    ↓         ↓
Bedrock   DynamoDB
(Agent)   (Memory)
```

### AWS Services

- **AWS Bedrock**: LLM reasoning (Claude 3 Sonnet)
- **Lambda**: Serverless compute for agent logic
- **API Gateway**: RESTful endpoints
- **DynamoDB**: User profiles, networking history, sessions
- **S3 + CloudFront**: Frontend hosting
- **CloudWatch**: Logging and monitoring

## Agentic AI Patterns

### 1. Intent Classification
Agent analyzes user query to determine action type:
- `find_people`: Search for relevant attendees
- `find_sessions`: Search for relevant sessions
- `conversation_starter`: Generate introduction message
- `general_query`: Answer general questions

### 2. Multi-Step Reasoning
Agent coordinates multiple operations:
1. Analyze user intent
2. Retrieve relevant data
3. Apply scoring algorithm
4. Format response naturally
5. Store interaction for context

### 3. Memory-Augmented Generation
Agent uses interaction history to:
- Avoid repeated recommendations
- Understand user preferences
- Provide contextual responses
- Improve over time

### 4. Tool Use
Agent calls backend tools/actions:
- `findRelevantPeople(criteria)`
- `findRelevantSessions(criteria)`
- `generateConversationStarter(context)`
- `recordConnection(userId, connectionId)`

## Scalability Considerations

- **Stateless API**: Easy horizontal scaling
- **Serverless**: Auto-scaling with Lambda
- **DynamoDB**: NoSQL for high throughput
- **Bedrock**: Managed LLM service
- **Caching**: CloudFront for frontend, API Gateway for backend

## Security

- AWS IAM for service authentication
- API Gateway authorization
- Input validation and sanitization
- Rate limiting on endpoints
- Secure credential management
