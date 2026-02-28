export class MemoryStore {
  constructor() {
    this.interactions = new Map();
    this.connections = new Map();
  }

  async getUserHistory(userId) {
    return this.interactions.get(userId) || [];
  }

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

  async getConnections(userId) {
    return this.connections.get(userId) || [];
  }

  async recordConnection(userId, connectionId) {
    const connections = this.connections.get(userId) || [];
    connections.push({
      connectionId,
      timestamp: new Date().toISOString()
    });
    this.connections.set(userId, connections);
  }
}
