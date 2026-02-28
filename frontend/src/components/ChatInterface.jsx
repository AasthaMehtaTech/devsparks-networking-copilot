import { useState } from 'react';

export default function ChatInterface({ profile }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !profile) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          userId: profile.id,
          context: { profile }
        })
      });

      const data = await response.json();
      const agentMessage = {
        role: 'assistant',
        content: data.message || 'No response',
        data: data
      };
      setMessages(prev => [...prev, agentMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, something went wrong.'
      }]);
    }

    setLoading(false);
  };

  if (!profile) {
    return (
      <div className="empty-state">
        <p>Please set up your profile first to start chatting with the AI assistant</p>
      </div>
    );
  }

  return (
    <div className="chat-interface">
      <h2>AI Networking Assistant</h2>
      
      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-welcome">
            <p>👋 Hi! I'm your AI networking copilot for DevSparks 2026.</p>
            <p>Ask me anything about speakers, sessions, or networking opportunities!</p>
            <ul>
              <li>"Who should I connect with if I work on AI infrastructure?"</li>
              <li>"Which sessions match my interest in multi-agent systems?"</li>
              <li>"Generate a conversation starter for meeting Anannya Roy"</li>
              <li>"Who should I meet if I'm interested in healthcare AI?"</li>
            </ul>
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role}`}>
            <div className="message-content">
              {msg.content.split('\n').map((line, i) => {
                // Handle bold text
                if (line.includes('**')) {
                  const parts = line.split('**');
                  return (
                    <p key={i}>
                      {parts.map((part, j) => 
                        j % 2 === 1 ? <strong key={j}>{part}</strong> : part
                      )}
                    </p>
                  );
                }
                // Regular line
                return line ? <p key={i}>{line}</p> : <br key={i} />;
              })}
            </div>
            {msg.data?.people && msg.data.people.length > 0 && (
              <div className="chat-recommendations">
                {msg.data.people.slice(0, 3).map(p => (
                  <div key={p.id} className="chat-person-card">
                    <div className="person-name">{p.name}</div>
                    <div className="person-role">{p.role} at {p.company}</div>
                    <div className="person-tags">
                      {p.skills?.slice(0, 3).map(skill => (
                        <span key={skill} className="mini-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {msg.data?.sessions && msg.data.sessions.length > 0 && (
              <div className="chat-recommendations">
                {msg.data.sessions.slice(0, 3).map(s => (
                  <div key={s.id} className="chat-session-card">
                    <div className="session-title">{s.title}</div>
                    <div className="session-meta">
                      <span>🎤 {s.speaker}</span>
                      <span>⏰ {s.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        
        {loading && <div className="message assistant loading">Thinking...</div>}
      </div>

      <form onSubmit={sendMessage} className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything about networking..."
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
