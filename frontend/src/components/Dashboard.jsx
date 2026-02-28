import { useState, useEffect } from 'react';

export default function Dashboard({ profile }) {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [connections, setConnections] = useState(new Set());

  useEffect(() => {
    if (profile?.id) {
      loadRecommendations();
      loadConnections();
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

  const loadConnections = async () => {
    try {
      const response = await fetch(`/api/networking/history/${profile.id}`);
      const data = await response.json();
      const connectedIds = new Set(data.connections?.map(c => c.connectionId) || []);
      setConnections(connectedIds);
    } catch (error) {
      console.error('Failed to load connections:', error);
    }
  };

  const handleConnect = async (person) => {
    try {
      await fetch('/api/networking/connection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: profile.id,
          connectionId: person.id,
          context: {
            name: person.name,
            company: person.company,
            matchScore: person.score
          }
        })
      });
      setConnections(new Set([...connections, person.id]));
      alert(`Connection request sent to ${person.name}! 🎉`);
    } catch (error) {
      console.error('Failed to connect:', error);
    }
  };

  const handleLinkedIn = (person) => {
    // In a real app, this would open LinkedIn profile or generate message
    const message = `Hi ${person.name.split(' ')[0]},\n\nI came across your profile at DevSparks 2026 and was impressed by your work in ${person.expertise}. I'm particularly interested in ${person.interests?.[0] || 'your field'} and would love to connect and exchange ideas.\n\nLooking forward to connecting!\n\nBest regards`;
    
    navigator.clipboard.writeText(message);
    alert(`LinkedIn message copied to clipboard! 📋\n\nPaste this when connecting with ${person.name} on LinkedIn.`);
  };

  const handleGitHub = (person) => {
    // In a real app, this would search GitHub or open profile
    const searchQuery = `${person.name} ${person.company}`.replace(/\s+/g, '+');
    window.open(`https://github.com/search?q=${searchQuery}&type=users`, '_blank');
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
                {connections.has(person.id) && (
                  <span className="connection-badge connected">✓ Connected</span>
                )}
                <div className="social-actions">
                  <button 
                    className="btn-social linkedin" 
                    onClick={() => handleLinkedIn(person)}
                    title="Copy LinkedIn message"
                  >
                    <span>🔗</span> LinkedIn
                  </button>
                  <button 
                    className="btn-social github" 
                    onClick={() => handleGitHub(person)}
                    title="Search on GitHub"
                  >
                    <span>💻</span> GitHub
                  </button>
                  <button 
                    className="btn-social connect" 
                    onClick={() => handleConnect(person)}
                    disabled={connections.has(person.id)}
                    title={connections.has(person.id) ? "Already connected" : "Send connection request"}
                  >
                    <span>✉️</span> {connections.has(person.id) ? 'Connected' : 'Connect'}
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
