import { BedrockAgent } from './bedrock-agent.js';
import { MockBedrockAgent } from './mock-bedrock.js';
import { RecommendationEngine } from './recommendation-engine.js';
import { MemoryStore } from '../services/memory.js';

export class AgentOrchestrator {
  constructor() {
    // Use mock agent if AWS credentials not configured
    const useMock = !process.env.AWS_ACCESS_KEY_ID || process.env.USE_MOCK === 'true';
    this.agent = useMock ? new MockBedrockAgent() : new BedrockAgent();
    this.recommender = new RecommendationEngine();
    this.memory = new MemoryStore();
    
    if (useMock) {
      console.log('🎭 Using Mock Bedrock Agent (demo mode)');
    } else {
      console.log('☁️  Using AWS Bedrock Agent');
    }
  }

  async processMessage(message, userId, context = {}) {
    const userHistory = await this.memory.getUserHistory(userId);
    const profile = context.profile || {};
    
    const agentContext = {
      userProfile: profile,
      history: userHistory,
      currentMessage: message
    };

    const intent = await this.agent.analyzeIntent(message, agentContext);
    
    let response;
    switch (intent.type) {
      case 'find_people':
        response = await this.handleFindPeople(userId, intent, profile);
        break;
      case 'find_sessions':
        response = await this.handleFindSessions(userId, intent, profile);
        break;
      case 'conversation_starter':
        response = await this.handleConversationStarter(intent);
        break;
      default:
        response = await this.agent.generateResponse(message, agentContext);
    }

    await this.memory.storeInteraction(userId, message, response);
    return response;
  }

  async generateRecommendations(userId, profile) {
    const history = await this.memory.getUserHistory(userId);
    const recommendations = await this.recommender.generate(profile, history);
    return recommendations;
  }

  async handleFindPeople(userId, intent, profile) {
    const people = await this.recommender.findRelevantPeople(profile, intent.criteria);
    return {
      type: 'people_recommendations',
      people,
      message: await this.agent.formatPeopleRecommendations(people, intent)
    };
  }

  async handleFindSessions(userId, intent, profile) {
    const sessions = await this.recommender.findRelevantSessions(profile, intent.criteria);
    return {
      type: 'session_recommendations',
      sessions,
      message: await this.agent.formatSessionRecommendations(sessions, intent)
    };
  }

  async handleConversationStarter(intent) {
    const starter = await this.agent.generateConversationStarter(intent.context);
    return {
      type: 'conversation_starter',
      message: starter
    };
  }
}
