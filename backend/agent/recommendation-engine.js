import { attendees, sessions, allAttendees } from '../data/seed-data.js';

export class RecommendationEngine {
  async generate(profile, history) {
    const people = await this.findRelevantPeople(profile, {});
    const recommendedSessions = await this.findRelevantSessions(profile, {});
    
    return {
      people: people.slice(0, 5),
      sessions: recommendedSessions.slice(0, 3),
      reminders: this.generateReminders(recommendedSessions)
    };
  }

  async findRelevantPeople(profile, criteria) {
    const userSkills = new Set(profile.skills || []);
    const userInterests = new Set(profile.interests || []);
    
    return allAttendees
      .map(person => ({
        ...person,
        score: this.calculatePersonScore(person, userSkills, userInterests, criteria)
      }))
      .filter(p => p.score > 0)
      .sort((a, b) => b.score - a.score);
  }

  async findRelevantSessions(profile, criteria) {
    const userInterests = new Set(profile.interests || []);
    const userGoals = new Set(profile.learningGoals || []);
    
    return sessions
      .map(session => ({
        ...session,
        score: this.calculateSessionScore(session, userInterests, userGoals, criteria)
      }))
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score);
  }

  calculatePersonScore(person, userSkills, userInterests, criteria) {
    let score = 0;
    
    person.skills?.forEach(skill => {
      if (userSkills.has(skill)) score += 2;
    });
    
    person.interests?.forEach(interest => {
      if (userInterests.has(interest)) score += 3;
    });
    
    if (criteria.expertise && person.expertise === criteria.expertise) score += 5;
    
    return score;
  }

  calculateSessionScore(session, userInterests, userGoals, criteria) {
    let score = 0;
    
    session.topics?.forEach(topic => {
      if (userInterests.has(topic)) score += 3;
      if (userGoals.has(topic)) score += 4;
    });
    
    if (criteria.topic && session.topics?.includes(criteria.topic)) score += 5;
    
    return score;
  }

  generateReminders(sessions) {
    return sessions.slice(0, 2).map(s => ({
      sessionId: s.id,
      title: s.title,
      time: s.time,
      reminder: `Don't miss: ${s.title} at ${s.time}`
    }));
  }
}
