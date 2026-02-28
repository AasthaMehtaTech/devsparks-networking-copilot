export class ProfileService {
  constructor() {
    this.profiles = new Map();
  }

  async createProfile(data) {
    const profile = {
      id: data.id || `user_${Date.now()}`,
      name: data.name,
      skills: data.skills || [],
      interests: data.interests || [],
      techStack: data.techStack || [],
      learningGoals: data.learningGoals || [],
      createdAt: new Date().toISOString()
    };
    this.profiles.set(profile.id, profile);
    return profile;
  }

  async getProfile(userId) {
    return this.profiles.get(userId) || null;
  }

  async updateProfile(userId, updates) {
    const profile = this.profiles.get(userId);
    if (!profile) throw new Error('Profile not found');
    
    const updated = { ...profile, ...updates, updatedAt: new Date().toISOString() };
    this.profiles.set(userId, updated);
    return updated;
  }
}
