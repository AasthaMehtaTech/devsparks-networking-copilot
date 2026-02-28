import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';

export class BedrockAgent {
  constructor() {
    this.client = new BedrockRuntimeClient({ region: process.env.AWS_REGION || 'us-east-1' });
    this.modelId = 'anthropic.claude-3-sonnet-20240229-v1:0';
  }

  async analyzeIntent(message, context) {
    const prompt = this.buildIntentPrompt(message, context);
    const response = await this.invokeModel(prompt);
    return this.parseIntent(response);
  }

  async generateResponse(message, context) {
    const prompt = this.buildResponsePrompt(message, context);
    const response = await this.invokeModel(prompt);
    return { type: 'text', message: response };
  }

  async formatPeopleRecommendations(people, intent) {
    const prompt = `Format these networking recommendations naturally:
${JSON.stringify(people, null, 2)}
User asked: ${intent.originalQuery}`;
    return await this.invokeModel(prompt);
  }

  async formatSessionRecommendations(sessions, intent) {
    const prompt = `Format these session recommendations naturally:
${JSON.stringify(sessions, null, 2)}
User asked: ${intent.originalQuery}`;
    return await this.invokeModel(prompt);
  }

  async generateConversationStarter(context) {
    const prompt = `Generate a personalized conversation starter for networking:
Context: ${JSON.stringify(context)}`;
    return await this.invokeModel(prompt);
  }

  buildIntentPrompt(message, context) {
    return `You are a networking assistant at DevSparks 2026. Analyze the user's intent.

User Profile: ${JSON.stringify(context.userProfile)}
Message: ${message}

Classify intent as one of: find_people, find_sessions, conversation_starter, general_query
Return JSON with: { "type": "intent_type", "criteria": {}, "originalQuery": "${message}" }`;
  }

  buildResponsePrompt(message, context) {
    return `You are a networking copilot at DevSparks 2026. Help the user with networking.

User Profile: ${JSON.stringify(context.userProfile)}
History: ${JSON.stringify(context.history?.slice(-5) || [])}
Message: ${message}

Provide helpful, actionable networking advice.`;
  }

  async invokeModel(prompt) {
    const payload = {
      anthropic_version: 'bedrock-2023-05-31',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }]
    };

    const command = new InvokeModelCommand({
      modelId: this.modelId,
      body: JSON.stringify(payload)
    });

    const response = await this.client.send(command);
    const result = JSON.parse(new TextDecoder().decode(response.body));
    return result.content[0].text;
  }

  parseIntent(response) {
    try {
      return JSON.parse(response);
    } catch {
      return { type: 'general_query', criteria: {}, originalQuery: '' };
    }
  }
}
