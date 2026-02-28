// Mock Bedrock agent for demo without AWS credentials

export class MockBedrockAgent {
  async analyzeIntent(message, context) {
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes('who') && (lowerMsg.includes('connect') || lowerMsg.includes('meet'))) {
      return {
        type: 'find_people',
        criteria: this.extractCriteria(message),
        originalQuery: message
      };
    }
    
    if (lowerMsg.includes('session') || lowerMsg.includes('attend')) {
      return {
        type: 'find_sessions',
        criteria: this.extractCriteria(message),
        originalQuery: message
      };
    }
    
    if (lowerMsg.includes('conversation starter') || lowerMsg.includes('introduction')) {
      return {
        type: 'conversation_starter',
        context: { message },
        originalQuery: message
      };
    }
    
    return {
      type: 'general_query',
      criteria: {},
      originalQuery: message
    };
  }

  extractCriteria(message) {
    const criteria = {};
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes('ai infrastructure')) criteria.expertise = 'AI Infrastructure';
    if (lowerMsg.includes('backend')) criteria.expertise = 'Backend Architecture';
    if (lowerMsg.includes('ml') || lowerMsg.includes('machine learning')) criteria.expertise = 'Machine Learning';
    if (lowerMsg.includes('agentic ai')) criteria.topic = 'Agentic AI';
    if (lowerMsg.includes('serverless')) criteria.topic = 'Serverless';
    
    return criteria;
  }

  async generateResponse(message, context) {
    return {
      type: 'text',
      message: `I understand you're asking about: "${message}". Let me help you with that based on your profile and the DevSparks 2026 event.`
    };
  }

  async formatPeopleRecommendations(people, intent) {
    if (people.length === 0) {
      return "I couldn't find anyone matching those specific criteria, but check out the general recommendations on your dashboard!";
    }
    
    const topPeople = people.slice(0, 3);
    let response = `Great question! Based on your profile and interests, here are the top people you should connect with:\n\n`;
    
    topPeople.forEach((person, idx) => {
      response += `**${person.name}** - ${person.role} at ${person.company}\n`;
      response += `${this.generateReason(person, intent)}\n`;
      if (person.bio) {
        response += `${person.bio}\n`;
      }
      response += `\n`;
    });
    
    response += `I've included their details below so you can learn more about their background!`;
    
    return response;
  }

  async formatSessionRecommendations(sessions, intent) {
    if (sessions.length === 0) {
      return "I couldn't find sessions matching those criteria, but check your dashboard for general recommendations!";
    }
    
    const topSessions = sessions.slice(0, 3);
    let response = `Perfect! Based on your learning goals, here are the sessions I recommend:\n\n`;
    
    topSessions.forEach((session, idx) => {
      response += `**${session.title}**\n`;
      response += `Speaker: ${session.speaker} | Time: ${session.time}\n`;
      if (session.description) {
        response += `${session.description}\n`;
      }
      response += `\n`;
    });
    
    response += `These sessions align perfectly with your interests in ${intent.criteria.topic || 'agentic AI and production systems'}. I'd recommend arriving a few minutes early to get a good seat!`;
    
    return response;
  }

  async generateConversationStarter(context) {
    const message = context.message || '';
    const name = this.extractName(message);
    
    if (name) {
      // Personalized starter based on the person's name
      const starters = {
        'Anannya Roy': `Here's a personalized conversation starter for Anannya:\n\n"Hi Anannya! I'm really excited about your session on getting agentic apps production-ready. I've been struggling with observability in my AI agents - they fail silently and it's hard to trace decisions. Would love to hear your approach to evaluation and drift detection. Are you using any specific AWS Bedrock features for this?"`,
        
        'Sunil Patel': `Here's a personalized conversation starter for Sunil:\n\n"Hi Sunil! Your session on NVIDIA DGX Spark sounds fascinating. I'm currently prototyping with billion-parameter models and the cloud costs are getting expensive. How does DGX Spark compare to cloud-based development? I'd love to learn more about integrating with NeMo and NIM microservices for agentic AI."`,
        
        'Mohammed Nawaz Shaikh': `Here's a personalized conversation starter for Mohammed:\n\n"Hi Mohammed! I'm really interested in your session on Microsoft Agent Framework. I'm building multi-agent workflows and looking for the right framework. What are the key advantages of the Microsoft approach compared to other frameworks? Are there any specific patterns you recommend for agent coordination?"`,
        
        'Arsh Goyal': `Here's a personalized conversation starter for Arsh:\n\n"Hi Arsh! Your talk on 'From Writing to Directing Code' really resonates with me. I'm trying to figure out which skills to focus on as AI tools evolve. What do you think are the most valuable skills for engineers in the agentic AI era? How should we be positioning ourselves for what's coming next?"`,
        
        'Gaurav Tripathi': `Here's a personalized conversation starter for Gaurav:\n\n"Hi Gaurav! Your work on India's first sovereign healthcare foundation model is incredible. I'm fascinated by how you're combining federated learning with agentic AI. How do you handle the privacy and security challenges while enabling AI-driven decision support? Would love to hear about the Knowledge Graph integration too."`,
        
        'Hiroshi Ito': `Here's a personalized conversation starter for Hiroshi:\n\n"Hi Hiroshi! I'm really looking forward to the panel on 'Context in the Age of AI'. At my company, we're struggling with how to structure knowledge systems before AI enters the workflow. How do you approach context engineering at Loglass? What organizational changes have you made to support AI-augmented development?"`,
        
        'Anand Hariharan': `Here's a personalized conversation starter for Anand:\n\n"Hi Anand! Your session on spec-driven development with AI caught my attention. We're trying to improve how our product teams leverage AI, but context is always the challenge. How does spec-driven development help with this? What's been your biggest lesson from the frontline?"`
      };
      
      return starters[name] || `Here's a conversation starter for meeting ${name}:\n\n"Hi ${name}! I noticed we share similar interests in agentic AI and production systems. I'd love to hear about your experience and share some insights from my work. Are you attending any of the AI sessions today?"`;
    }
    
    return `Here's a conversation starter you can use:\n\n"Hi! I'm exploring agentic AI and multi-agent systems at DevSparks. I noticed your background in this space - I'd love to hear about your approach and share some ideas. What sessions are you most excited about today?"`;
  }

  extractName(message) {
    const match = message.match(/meeting\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i);
    return match ? match[1] : null;
  }

  generateReason(person, intent) {
    const reasons = [];
    
    if (person.expertise && intent.criteria?.expertise === person.expertise) {
      reasons.push(`✓ Expert in ${person.expertise} (exactly what you're looking for)`);
    } else if (person.expertise) {
      reasons.push(`✓ Specializes in ${person.expertise}`);
    }
    
    if (person.skills?.length > 0) {
      const topSkills = person.skills.slice(0, 2).join(' and ');
      reasons.push(`✓ Strong background in ${topSkills}`);
    }
    
    if (person.interests?.length > 0) {
      reasons.push(`✓ Shares your interest in ${person.interests[0]}`);
    }
    
    return reasons.join('\n') || 'Relevant background for networking';
  }
}
