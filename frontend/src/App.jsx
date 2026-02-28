import { useState } from 'react';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';

export default function App() {
  const [profile, setProfile] = useState(null);
  const [view, setView] = useState('profile');

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 DevSparks Networking Copilot</h1>
        <p>AI-powered networking for DevSparks 2026 • Pune Edition</p>
      </header>

      <nav className="nav">
        <button onClick={() => setView('profile')} className={view === 'profile' ? 'active' : ''}>
          Profile
        </button>
        <button onClick={() => setView('dashboard')} className={view === 'dashboard' ? 'active' : ''}>
          Dashboard
        </button>
        <button onClick={() => setView('chat')} className={view === 'chat' ? 'active' : ''}>
          AI Assistant
        </button>
      </nav>

      <main className="main">
        {view === 'profile' && <ProfileSetup profile={profile} onSave={setProfile} />}
        {view === 'dashboard' && <Dashboard profile={profile} />}
        {view === 'chat' && <ChatInterface profile={profile} />}
      </main>
    </div>
  );
}
