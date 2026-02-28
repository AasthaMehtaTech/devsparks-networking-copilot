# ✅ Final Pre-Demo Checklist

## 🎯 Quick Status Check

Run through this checklist before your demo:

### 1. Servers Running ✅
```bash
# Check backend
curl http://localhost:3001/health
# Should return: {"status":"healthy","service":"DevSparks Networking Copilot"}

# Check frontend
# Open http://localhost:3000 in browser
# Should show the app
```

**Status**: 
- [ ] Backend running on port 3001
- [ ] Frontend running on port 3000

---

### 2. Core Features Working ✅

Open http://localhost:3000 and test:

**Profile Tab:**
- [ ] Can fill in profile form
- [ ] Save button works
- [ ] Profile data persists

**Dashboard Tab:**
- [ ] Shows "Please set up your profile" if no profile
- [ ] Shows recommendations after profile saved
- [ ] People cards display correctly
- [ ] Session cards display correctly
- [ ] Match scores visible

**AI Assistant Tab:**
- [ ] Shows welcome message
- [ ] Can type and send messages
- [ ] Receives responses
- [ ] Responses are formatted correctly

---

### 3. Social Features Working ✅

On Dashboard, test person cards:

**LinkedIn Button:**
- [ ] Click shows alert with message
- [ ] Message is copied to clipboard
- [ ] Message is personalized with person's name

**GitHub Button:**
- [ ] Click opens new tab
- [ ] Searches GitHub for person's name
- [ ] URL is correct

**Connect Button:**
- [ ] Click shows success alert
- [ ] Button changes to "Connected"
- [ ] Button becomes disabled
- [ ] Green badge appears

---

### 4. AI Chat Responses ✅

Test these queries in AI Assistant:

**Query 1:**
```
Who should I connect with if I work on AI infrastructure?
```
- [ ] Returns Anannya Roy and/or Sunil Patel
- [ ] Shows person cards with details
- [ ] Explains why they're relevant

**Query 2:**
```
Which sessions match my interest in multi-agent systems?
```
- [ ] Returns relevant sessions
- [ ] Shows session details
- [ ] Explains alignment with interests

**Query 3:**
```
Generate a conversation starter for meeting Anannya Roy
```
- [ ] Returns personalized message
- [ ] Mentions her session
- [ ] Includes technical topics
- [ ] Sounds natural and professional

---

### 5. Optional: MCP Setup ✅

Only if you want to demo MCP features:

**Check uv installed:**
```bash
uv --version
```
- [ ] uv is installed

**Check MCP config:**
- [ ] File exists: `.kiro/settings/mcp.json`
- [ ] GitHub token added (optional)
- [ ] Servers configured

**In Kiro IDE (if available):**
- [ ] MCP servers panel visible
- [ ] Servers show as connected
- [ ] Can test tools

---

### 6. Demo Environment ✅

**Browser:**
- [ ] Clean window (incognito mode)
- [ ] Zoom at 100% or 110%
- [ ] No unnecessary tabs
- [ ] Console cleared (F12 → Console → Clear)

**Recording:**
- [ ] Screen recording tool ready
- [ ] Microphone tested
- [ ] Recording area selected
- [ ] Audio levels checked

**Reference Materials:**
- [ ] DEMO_COMPLETE_GUIDE.md open
- [ ] Demo profile ready to copy
- [ ] Demo questions ready to copy

---

### 7. Demo Profile Ready ✅

Have this ready to copy-paste:

```
Name: Alex Developer

Skills: AWS Bedrock, Python, Multi-Agent Systems, React, NVIDIA CUDA

Interests: Agentic AI, Production AI, Multi-Agent Orchestration, AI Observability, Healthcare AI

Tech Stack: AWS Bedrock, Lambda, DynamoDB, NVIDIA DGX, Microsoft Azure

Learning Goals: Production-ready agentic apps, Multi-agent frameworks, AI observability, Context engineering
```

---

### 8. Demo Questions Ready ✅

Have these ready to copy-paste:

**Question 1:**
```
Who should I connect with if I work on AI infrastructure?
```

**Question 2:**
```
Which sessions match my interest in multi-agent systems?
```

**Question 3:**
```
Generate a conversation starter for meeting Anannya Roy
```

**Question 4 (Optional):**
```
Who should I meet if I'm interested in healthcare AI?
```

---

### 9. Talking Points Memorized ✅

Key phrases to mention:

- [ ] "Agentic AI system"
- [ ] "AWS Bedrock with Claude 3 Sonnet"
- [ ] "Multi-agent orchestration"
- [ ] "Personalized conversation starters"
- [ ] "Production-ready architecture"
- [ ] "Cloud-native, scalable"

---

### 10. Backup Plan ✅

If something goes wrong:

**App not loading:**
```bash
# Restart servers
cd backend && npm run dev
cd frontend && npm run dev
```

**Profile not saving:**
- Hard refresh: Cmd/Ctrl + Shift + R
- Check browser console for errors

**Chat not responding:**
- Refresh page
- Re-save profile
- Check backend terminal

**Social buttons not working:**
- They should work! But if not, explain the feature verbally
- Show the code in editor as backup

---

## 🎬 Demo Flow Summary

### 4-Minute Version
1. **Intro** (15s): "Agentic AI for conference networking"
2. **Profile** (30s): Fill and save
3. **Dashboard** (45s): Show recommendations + 1 social button
4. **Chat** (2m): 3 questions
5. **Architecture** (30s): Explain multi-agent
6. **Close** (15s): "Production-ready, solves real problems"

### 6-8 Minute Version
1. **Intro** (30s): Full explanation
2. **Profile** (45s): Fill and save
3. **Dashboard** (90s): Show all features + all social buttons
4. **Chat** (2-3m): 3-4 questions with explanations
5. **Architecture** (60s): Show code or detailed explanation
6. **MCP/Hooks** (60s): Optional advanced features
7. **Close** (30s): Full summary

---

## 🚀 Final Checks

Before you start recording:

- [ ] All checkboxes above are checked
- [ ] Servers are running
- [ ] Browser is ready
- [ ] Recording tool is ready
- [ ] You're feeling confident!

---

## 🎉 You're Ready to Demo!

Everything is working and ready. Follow **DEMO_COMPLETE_GUIDE.md** for the full script.

**Quick Start:**
1. Open http://localhost:3000
2. Start recording
3. Follow the demo script
4. Show enthusiasm!
5. Have fun! 🎉

---

## 📞 Quick Help

**If you need help during demo:**
- Pause recording
- Check browser console (F12)
- Check backend terminal
- Restart servers if needed
- Resume recording

**After demo:**
- Stop recording
- Review footage
- Trim if needed
- Export and share!

---

Good luck with your DevSparks 2026 demo! 🚀

You've got this! 💪
