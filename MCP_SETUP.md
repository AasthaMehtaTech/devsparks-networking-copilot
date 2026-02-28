# MCP & Kiro Powers Setup Guide

## Overview

This guide helps you set up Model Context Protocol (MCP) servers and Kiro Powers to enhance the DevSparks Networking Copilot with external integrations like GitHub and LinkedIn.

## Prerequisites

### Install uv (Required)

MCP servers require `uv` to run. Install it first:

**macOS/Linux:**
```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

**Windows:**
```powershell
powershell -c "irm https://astral.sh/uv/install.ps1 | iex"
```

**Alternative (pip):**
```bash
pip install uv
```

**Verify installation:**
```bash
uv --version
```

⚠️ **Note**: Restart Kiro IDE after installing uv.

---

## Option 1: MCP Configuration (Manual Setup)

### What is MCP?

Model Context Protocol (MCP) allows Kiro to communicate with external servers to access specialized tools and information.

### Configured MCP Servers

The project includes two MCP servers in `.kiro/settings/mcp.json`:

#### 1. GitHub MCP Server
**Purpose**: Search GitHub profiles, repositories, and user activity

**Tools Available:**
- `search_repositories` - Find repos by topic/language
- `get_file_contents` - Read file contents from repos
- `search_users` - Find GitHub users by name/location

**Setup:**
1. Get a GitHub Personal Access Token:
   - Go to https://github.com/settings/tokens
   - Click "Generate new token (classic)"
   - Select scopes: `repo`, `user`
   - Copy the token

2. Add token to `.kiro/settings/mcp.json`:
```json
{
  "mcpServers": {
    "github": {
      "command": "uvx",
      "args": ["mcp-server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "your_token_here"
      },
      "disabled": false,
      "autoApprove": ["search_repositories", "get_file_contents", "search_users"]
    }
  }
}
```

#### 2. Fetch MCP Server
**Purpose**: Fetch content from any URL

**Tools Available:**
- `fetch` - Retrieve content from web pages

**Setup:**
Already configured! No additional setup needed.

### Testing MCP Servers

1. Open Kiro IDE
2. Click the Kiro Ghost icon in the activity bar
3. In MCP SERVERS section, you should see:
   - ✅ github (Connected)
   - ✅ fetch (Connected)

4. Test a tool:
   - Right-click on `search_users` under github
   - Choose "Test Tool"
   - Try: "Search for GitHub users interested in AI and machine learning"

### Using MCP in Chat

Ask Kiro questions that leverage MCP tools:

**GitHub Examples:**
- "Find GitHub profiles for speakers interested in agentic AI"
- "Search for repositories about AWS Bedrock and multi-agent systems"
- "Show me the GitHub activity of developers working on AI agents"

**Fetch Examples:**
- "Fetch the latest AWS Bedrock documentation"
- "Get information from the DevSparks 2026 website"

---

## Option 2: Kiro Powers (Recommended)

### What are Kiro Powers?

Kiro Powers are pre-packaged bundles that include:
- MCP server configuration
- Documentation and steering files
- Automated workflows
- One-click installation

### Installing Powers

1. Click the Kiro Ghost with thunder icon (⚡) in the activity bar
2. Browse available powers
3. Click "+ Install" on any power

### Recommended Powers for This Project

#### 1. GitHub Power
**Keywords**: github, repository, code, version control
**Features**:
- Search GitHub profiles and repos
- View user activity and contributions
- Find similar developers

**Install**: Search "GitHub" in Powers panel

#### 2. AWS Documentation Power
**Keywords**: aws, bedrock, lambda, dynamodb
**Features**:
- Search AWS documentation
- Get API references
- Best practices and examples

**Install**: Search "AWS" in Powers panel

#### 3. LinkedIn Power (Community)
**Keywords**: linkedin, networking, professional
**Features**:
- Find LinkedIn profiles
- Generate connection messages
- Professional networking tips

**Install**: Search "LinkedIn" in Powers panel or install from GitHub URL

### Creating Custom Powers

You can create your own power for DevSparks-specific features:

```bash
# Create power directory
mkdir -p ~/.kiro/powers/custom/devsparks-networking

# Create POWER.md
cat > ~/.kiro/powers/custom/devsparks-networking/POWER.md << 'EOF'
# DevSparks Networking Power

Keywords: devsparks, conference, networking, speakers

## Tools

- find_similar_profiles: Find attendees with similar interests
- generate_intro: Generate personalized introductions
- track_connections: Track networking connections

## Usage

Ask: "Find people similar to Anannya Roy at DevSparks"
EOF
```

---

## Kiro Hooks Setup

### What are Hooks?

Hooks automate agent actions based on IDE events. The project includes three hooks:

### 1. Networking Follow-up Reminder
**Trigger**: User-triggered (manual)
**Action**: Reviews networking history and suggests follow-ups

**Usage:**
- Click the hook in Agent Hooks panel
- Or ask: "Remind me to follow up with my connections"

### 2. Profile Enhancement Suggestions
**Trigger**: When you submit a prompt
**Action**: Suggests profile improvements based on speakers

**Usage:**
- Automatically runs when you chat with Kiro
- Suggests skills/interests to add

### 3. GitHub Profile Finder
**Trigger**: After recommendation tool use
**Action**: Finds GitHub profiles for recommended people

**Usage:**
- Automatically runs after getting recommendations
- Shows GitHub activity and repos

### Managing Hooks

**View Hooks:**
1. Open Explorer view
2. Find "Agent Hooks" section
3. See all configured hooks

**Create New Hook:**
1. Open Command Palette (Cmd/Ctrl + Shift + P)
2. Search "Open Kiro Hook UI"
3. Follow the wizard

**Edit Hook:**
- Edit JSON files in `.kiro/hooks/`
- Hooks auto-reload on save

---

## Enhanced Features

### Social Integration

The app now includes social action buttons on each person card:

**LinkedIn Button** 🔗
- View LinkedIn profile
- Generate connection message
- See mutual connections

**GitHub Button** 💻
- View GitHub profile
- See recent activity
- Check popular repos

**Connect Button** ✉️
- Send connection request
- Generate personalized message
- Track connection status

### Using Social Features

1. **View Recommendations**: Go to Dashboard
2. **Click Social Buttons**: On any person card
3. **AI-Generated Messages**: Kiro generates personalized connection messages

**Example Workflow:**
1. Get recommendations for AI infrastructure experts
2. Click "GitHub" to see their repos
3. Click "Connect" to generate a personalized message
4. Copy message and send on LinkedIn

---

## Troubleshooting

### MCP Server Not Connecting

**Issue**: Server shows ❌ in MCP SERVERS section

**Solutions:**
1. Check uv is installed: `uv --version`
2. Restart Kiro IDE
3. Check token/credentials in mcp.json
4. Ask Kiro: "Troubleshoot MCP server connection issues"

### GitHub Token Issues

**Issue**: GitHub MCP server fails to authenticate

**Solutions:**
1. Verify token has correct scopes (repo, user)
2. Token hasn't expired
3. Update token in `.kiro/settings/mcp.json`
4. Restart MCP server from panel

### Hook Not Triggering

**Issue**: Hook doesn't run when expected

**Solutions:**
1. Check hook JSON syntax is valid
2. Verify trigger type matches your action
3. Check hook is not disabled
4. View hook logs in Output panel

### Power Not Loading

**Issue**: Power doesn't activate on keywords

**Solutions:**
1. Check power is installed in `~/.kiro/powers/installed/`
2. Verify MCP server for power is connected
3. Use exact keywords from power documentation
4. Restart Kiro IDE

---

## Best Practices

### MCP Usage
- ✅ Auto-approve safe, read-only tools
- ✅ Test tools before using in production
- ✅ Keep tokens secure (use environment variables)
- ❌ Don't commit tokens to git

### Powers Usage
- ✅ Install only powers you need
- ✅ Review power documentation before use
- ✅ Update powers regularly
- ❌ Don't install untrusted community powers

### Hooks Usage
- ✅ Start with simple hooks
- ✅ Test hooks thoroughly
- ✅ Use descriptive names
- ❌ Don't create circular dependencies

---

## Examples

### Find Similar Profiles

**Prompt:**
```
Using GitHub MCP, find developers with similar profiles to Anannya Roy 
(AWS, Bedrock, Agentic AI). Show their recent activity and popular repos.
```

### Generate Connection Message

**Prompt:**
```
Generate a personalized LinkedIn connection message for Sunil Patel 
mentioning his NVIDIA DGX Spark session and my interest in GenAI acceleration.
```

### Track Networking

**Prompt:**
```
Show me all the people I've connected with at DevSparks 2026 and suggest 
follow-up actions for each person.
```

---

## Additional Resources

- **MCP Documentation**: https://modelcontextprotocol.io
- **Kiro Powers**: https://kiro.dev/powers
- **GitHub MCP Server**: https://github.com/modelcontextprotocol/servers
- **Creating Powers**: https://docs.kiro.dev/powers/create

---

## Quick Reference

### MCP Commands
```bash
# Test MCP server
Right-click tool → Test Tool

# Restart MCP server
MCP panel → Click refresh icon

# View MCP logs
Output panel → Select MCP server
```

### Power Commands
```bash
# List installed powers
~/.kiro/powers/installed/

# Activate power
Mention keywords in chat

# Update power
Powers panel → Click update icon
```

### Hook Commands
```bash
# Trigger user hook
Agent Hooks panel → Click hook

# View hook logs
Output panel → Agent Hooks

# Edit hook
.kiro/hooks/ → Edit JSON
```

---

**Ready to enhance your networking experience with MCP and Powers!** 🚀
