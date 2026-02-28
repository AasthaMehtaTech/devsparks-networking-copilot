---
inclusion: auto
---

# Agentic AI Patterns for DevSparks Networking Copilot

## Core Agentic AI Principles

This project demonstrates production-ready agentic AI patterns. Follow these guidelines when working with AI agents.

## Agent Architecture Patterns

### 1. Single Responsibility Agents

Each agent should have ONE clear purpose:

```javascript
// ✅ GOOD: Focused agent
class BedrockAgent {
  async analyzeIntent(message, context) {
    // Only handles intent classification
  }
  
  async generateResponse(message, context) {
    // Only handles response generation
  }
}

// ❌ BAD: Agent doing too much
class SuperAgent {
  async doEverything(input) {
    // Intent, recommendations, memory, formatting...
  }
}
```

### 2. Orchestration Pattern

Use an orchestrator to coordinate multiple agents:

```javascript
class AgentOrchestrator {
  constructor() {
    this.intentAgent = new BedrockAgent();
    this.recommendationAgent = new RecommendationEngine();
    this.memoryAgent = new MemoryStore();
  }
  
  async processMessage(message, userId, context) {
    // 1. Analyze intent
    const intent = await this.intentAgent.analyzeIntent(message, context);
    
    // 2. Route to appropriate handler
    const result = await this.routeToHandler(intent);
    
    // 3. Store in memory
    await this.memoryAgent.storeInteraction(userId, message, result);
    
    return result;
  }
}
```

### 3. Tool Use Pattern

Agents should call tools/functions, not implement everything:

```javascript
class RecommendationEngine {
  // Agent provides tools
  async findRelevantPeople(profile, criteria) {
    // Tool implementation
  }
  
  async findRelevantSessions(profile, criteria) {
    // Tool implementation
  }
}

// Orchestrator calls tools
const people = await this.recommender.findRelevantPeople(profile, criteria);
```

## Intent Classification

### Clear Intent Types

Define explicit intent types:

```javascript
const INTENT_TYPES = {
  FIND_PEOPLE: 'find_people',
  FIND_SESSIONS: 'find_sessions',
  CONVERSATION_STARTER: 'conversation_starter',
  GENERAL_QUERY: 'general_query'
};
```

### Intent Analysis

Extract criteria from user input:

```javascript
async analyzeIntent(message, context) {
  const lowerMsg = message.toLowerCase();
  
  // Pattern matching for intent
  if (lowerMsg.includes('who') && lowerMsg.includes('connect')) {
    return {
      type: 'find_people',
      criteria: this.extractCriteria(message),
      originalQuery: message
    };
  }
  
  // More patterns...
}
```

## Context Management

### Context Structure

Maintain rich context for agents:

```javascript
const agentContext = {
  userProfile: {
    skills: [...],
    interests: [...],
    learningGoals: [...]
  },
  history: [...recentInteractions],
  currentMessage: message,
  sessionData: {...}
};
```

### Context Pruning

Keep context relevant and sized appropriately:

```javascript
async getUserHistory(userId) {
  const fullHistory = this.interactions.get(userId) || [];
  
  // Only return last 5 interactions
  return fullHistory.slice(-5);
}
```

## Memory Patterns

### Interaction Memory

Store every interaction for context:

```javascript
async storeInteraction(userId, message, response) {
  const history = this.interactions.get(userId) || [];
  
  history.push({
    timestamp: new Date().toISOString(),
    message,
    response,
    type: response.type
  });
  
  this.interactions.set(userId, history);
}
```

### Avoiding Repetition

Use memory to prevent repeated recommendations:

```javascript
async getConnections(userId) {
  return this.connections.get(userId) || [];
}

// Filter out already recommended people
const newRecommendations = allPeople.filter(person => 
  !connections.includes(person.id)
);
```

## Prompt Engineering

### System Prompts

Be specific about the agent's role:

```javascript
const systemPrompt = `You are a networking assistant at DevSparks 2026. 
Your role is to help developers discover relevant speakers and sessions.

User Profile: ${JSON.stringify(context.userProfile)}
Recent History: ${JSON.stringify(context.history)}

Analyze the user's intent and provide helpful recommendations.`;
```

### Few-Shot Examples

Provide examples for better results:

```javascript
const prompt = `Classify user intent:

Examples:
- "Who should I meet?" → find_people
- "Which sessions about AI?" → find_sessions
- "Help me introduce myself to Sarah" → conversation_starter

User message: ${message}
Intent:`;
```

### Structured Output

Request specific output formats:

```javascript
const prompt = `Return JSON with this structure:
{
  "type": "intent_type",
  "criteria": {},
  "originalQuery": "${message}"
}`;
```

## Recommendation Algorithms

### Scoring System

Implement transparent scoring:

```javascript
calculatePersonScore(person, userSkills, userInterests, criteria) {
  let score = 0;
  
  // Skill matching (2 points each)
  person.skills?.forEach(skill => {
    if (userSkills.has(skill)) score += 2;
  });
  
  // Interest matching (3 points each)
  person.interests?.forEach(interest => {
    if (userInterests.has(interest)) score += 3;
  });
  
  // Exact expertise match (5 points)
  if (criteria.expertise && person.expertise === criteria.expertise) {
    score += 5;
  }
  
  return score;
}
```

### Ranking and Filtering

Always rank and limit results:

```javascript
const rankedPeople = allPeople
  .map(person => ({
    ...person,
    score: this.calculateScore(person, profile)
  }))
  .filter(p => p.score > 0)  // Only relevant results
  .sort((a, b) => b.score - a.score)  // Highest first
  .slice(0, 5);  // Top 5 only
```

## Response Generation

### Natural Language Formatting

Make responses conversational:

```javascript
async formatPeopleRecommendations(people, intent) {
  let response = `Great question! Based on your profile, here are the top people you should connect with:\n\n`;
  
  people.forEach(person => {
    response += `**${person.name}** - ${person.role} at ${person.company}\n`;
    response += `${this.generateReason(person, intent)}\n\n`;
  });
  
  return response;
}
```

### Personalization

Reference user context in responses:

```javascript
const response = `Based on your interest in ${userInterest}, I recommend...`;
```

## Error Handling

### Graceful Degradation

Always have fallbacks:

```javascript
async processMessage(message, userId, context) {
  try {
    const intent = await this.agent.analyzeIntent(message, context);
    return await this.handleIntent(intent);
  } catch (error) {
    console.error('Agent error:', error);
    
    // Fallback to simple response
    return {
      type: 'text',
      message: 'I encountered an issue. Please try rephrasing your question.'
    };
  }
}
```

### Validation

Validate agent outputs:

```javascript
parseIntent(response) {
  try {
    const intent = JSON.parse(response);
    
    // Validate structure
    if (!intent.type || !VALID_INTENT_TYPES.includes(intent.type)) {
      return { type: 'general_query', criteria: {} };
    }
    
    return intent;
  } catch {
    return { type: 'general_query', criteria: {} };
  }
}
```

## Testing Agents

### Mock Agents for Testing

Create mock versions for development:

```javascript
export class MockBedrockAgent {
  async analyzeIntent(message, context) {
    // Deterministic logic for testing
    if (message.includes('who')) {
      return { type: 'find_people', criteria: {} };
    }
    // More patterns...
  }
}
```

### Test Different Scenarios

```javascript
describe('AgentOrchestrator', () => {
  it('should handle find_people intent', async () => {
    const result = await orchestrator.processMessage(
      'Who should I meet?',
      'user123',
      { profile: testProfile }
    );
    
    expect(result.type).toBe('people_recommendations');
    expect(result.people).toHaveLength(5);
  });
});
```

## Performance Optimization

### Caching

Cache expensive operations:

```javascript
class RecommendationEngine {
  constructor() {
    this.cache = new Map();
  }
  
  async generate(profile, history) {
    const cacheKey = JSON.stringify(profile);
    
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }
    
    const result = await this.computeRecommendations(profile);
    this.cache.set(cacheKey, result);
    
    return result;
  }
}
```

### Parallel Processing

Run independent operations in parallel:

```javascript
async generateRecommendations(userId, profile) {
  const [people, sessions] = await Promise.all([
    this.recommender.findRelevantPeople(profile, {}),
    this.recommender.findRelevantSessions(profile, {})
  ]);
  
  return { people, sessions };
}
```

## Production Considerations

### Rate Limiting

Protect against abuse:

```javascript
class RateLimiter {
  constructor(maxRequests = 10, windowMs = 60000) {
    this.requests = new Map();
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }
  
  async checkLimit(userId) {
    const now = Date.now();
    const userRequests = this.requests.get(userId) || [];
    
    // Remove old requests
    const recentRequests = userRequests.filter(
      time => now - time < this.windowMs
    );
    
    if (recentRequests.length >= this.maxRequests) {
      throw new Error('Rate limit exceeded');
    }
    
    recentRequests.push(now);
    this.requests.set(userId, recentRequests);
  }
}
```

### Monitoring

Log agent decisions:

```javascript
async processMessage(message, userId, context) {
  console.log('Agent processing:', {
    userId,
    message: message.substring(0, 50),
    timestamp: new Date().toISOString()
  });
  
  const result = await this.handleMessage(message, userId, context);
  
  console.log('Agent result:', {
    userId,
    type: result.type,
    duration: Date.now() - startTime
  });
  
  return result;
}
```

### Cost Management

Track LLM usage:

```javascript
async invokeModel(prompt) {
  const startTime = Date.now();
  const response = await this.client.send(command);
  
  // Log for cost tracking
  console.log('LLM usage:', {
    model: this.modelId,
    inputTokens: prompt.length / 4,  // Rough estimate
    outputTokens: response.length / 4,
    duration: Date.now() - startTime
  });
  
  return response;
}
```

## Best Practices Summary

✅ **DO:**
- Keep agents focused on single responsibilities
- Use orchestrators for multi-step workflows
- Maintain context for better responses
- Store interactions in memory
- Implement graceful error handling
- Test with mock agents
- Monitor agent performance
- Cache expensive operations

❌ **DON'T:**
- Create monolithic agents that do everything
- Ignore user context
- Return raw LLM outputs without validation
- Skip error handling
- Forget to limit result sizes
- Expose internal errors to users
- Make blocking synchronous calls
- Store sensitive data in memory

## Resources

- AWS Bedrock Best Practices: https://docs.aws.amazon.com/bedrock/
- LangChain Agents: https://python.langchain.com/docs/modules/agents/
- Prompt Engineering Guide: https://www.promptingguide.ai/

---

**Remember**: Agentic AI is about autonomous decision-making, not just LLM calls. Design for reliability, observability, and user trust.
