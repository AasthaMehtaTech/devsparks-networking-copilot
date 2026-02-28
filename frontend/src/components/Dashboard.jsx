import { useState, useEffect } from 'react';

export default function Dashboard({ profile }) {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (profile?.id) {
      loadRecommendations();
    }
  }, [profile]);

  const loadRecommendations = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/agent/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: profile.id, profile })
      });
      const data = await response.json();
      setRecommendations(data);
    } catch (error) {
      console.error('Failed to load recommendations:', error);
    }
    setLoading(false);
  };

  if (!profile) {
    return (
      <div className="empty-state">
        <p>Please set up your profile first to get personalized recommendations</p>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">Loading your personalized recommendations</div>;
  }

  return (
    <div className="dashboard">
      <h2>Your Networking Dashboard</h2>
      <p className="dashboard-subtitle">Personalized recommendations based on your profile</p>

      <section className="card">
        <h3>👥 People You Should Meet</h3>
        {recommendations?.people?.length > 0 ? (
          <div className="people-list">
            {recommendations.people.map(person => (
              <div key={person.id} className="person-card">
                <h4>{person.name}</h4>
                <p className="role">{person.role} at {person.company}</p>
                <p className="bio">{person.bio}</p>
                <div className="tags">
                  {person.skills?.slice(0, 3).map(skill => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
                <p className="match-score">Match Score: {person.score} points</p>
                <div className="social-actions">
                  <button className="btn-social linkedin" title="View LinkedIn Profile">
                    <span>🔗</span> LinkedIn
                  </button>
                  <button className="btn-social github" title="View GitHub Profile">
                    <span>💻</span> GitHub
                  </button>
                  <button className="btn-social connect" title="Connect">
                    <span>✉️</span> Connect
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No recommendations yet. Complete your profile to get started!</p>
        )}
      </section>

      <section className="card">
        <h3>📅 Sessions You Should Attend</h3>
        {recommendations?.sessions?.length > 0 ? (
          <div className="sessions-list">
            {recommendations.sessions.map(session => (
              <div key={session.id} className="session-card">
                <h4>{session.title}</h4>
                <p className="speaker">🎤 {session.speaker}</p>
                <p className="time">⏰ {session.time} • {session.track}</p>
                <p className="description">{session.description}</p>
                <div className="tags">
                  {session.topics?.map(topic => (
                    <span key={topic} className="tag">{topic}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No session recommendations yet. Complete your profile to get started!</p>
        )}
      </section>

      <section className="card">
        <h3>🔔 Reminders</h3>
        {recommendations?.reminders?.length > 0 ? (
          <ul className="reminders-list">
            {recommendations.reminders.map(reminder => (
              <li key={reminder.sessionId}>{reminder.reminder}</li>
            ))}
          </ul>
        ) : (
          <p>No reminders</p>
        )}
      </section>
    </div>
  );
}
