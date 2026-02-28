import { useState, useEffect } from 'react';

export default function ProfileSetup({ profile, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    skills: '',
    interests: '',
    techStack: '',
    learningGoals: ''
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        skills: profile.skills?.join(', ') || '',
        interests: profile.interests?.join(', ') || '',
        techStack: profile.techStack?.join(', ') || '',
        learningGoals: profile.learningGoals?.join(', ') || ''
      });
    }
  }, [profile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    const profileData = {
      name: formData.name,
      skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
      interests: formData.interests.split(',').map(s => s.trim()).filter(Boolean),
      techStack: formData.techStack.split(',').map(s => s.trim()).filter(Boolean),
      learningGoals: formData.learningGoals.split(',').map(s => s.trim()).filter(Boolean)
    };

    const response = await fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profileData)
    });

    const saved = await response.json();
    setSaving(false);
    onSave(saved);
  };

  return (
    <div className="profile-setup">
      <h2>Your Profile</h2>
      <p className="profile-subtitle">Tell us about yourself to get personalized recommendations</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your name"
          />
        </div>

        <div className="form-group">
          <label>Skills (comma-separated)</label>
          <input
            type="text"
            value={formData.skills}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            placeholder="React, Node.js, AWS"
          />
        </div>

        <div className="form-group">
          <label>Interests (comma-separated)</label>
          <input
            type="text"
            value={formData.interests}
            onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
            placeholder="Agentic AI, Serverless, ML"
          />
        </div>

        <div className="form-group">
          <label>Tech Stack (comma-separated)</label>
          <input
            type="text"
            value={formData.techStack}
            onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
            placeholder="Python, AWS Bedrock, DynamoDB"
          />
        </div>

        <div className="form-group">
          <label>Learning Goals (comma-separated)</label>
          <input
            type="text"
            value={formData.learningGoals}
            onChange={(e) => setFormData({ ...formData, learningGoals: e.target.value })}
            placeholder="Multi-agent systems, Production AI"
          />
        </div>

        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Saving...' : profile ? 'Update Profile' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
}
