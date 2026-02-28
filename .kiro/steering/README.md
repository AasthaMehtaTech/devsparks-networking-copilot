# Steering Files for DevSparks Networking Copilot

These steering files provide guidance and best practices for working on this project. They are automatically included when using Kiro AI assistant.

## Available Steering Files

### 1. project-context.md
**Purpose**: Project-specific context and information
**Includes**:
- Project overview and architecture
- Data models and API endpoints
- Real event data (speakers, sessions)
- Common tasks and quick reference
- What to change vs what not to change

**Use when**: Working on any part of the project

---

### 2. development-standards.md
**Purpose**: General development standards and conventions
**Includes**:
- Code style guidelines
- File organization
- Naming conventions
- API design patterns
- Error handling
- Testing guidelines
- Git workflow
- Security best practices

**Use when**: Writing new code or refactoring

---

### 3. react-best-practices.md
**Purpose**: React-specific best practices
**Includes**:
- Component design patterns
- State management with hooks
- useEffect best practices
- Props and event handlers
- Performance optimization
- Accessibility
- Common pitfalls to avoid

**Use when**: Working on frontend React components

---

### 4. agentic-ai-patterns.md
**Purpose**: Agentic AI architecture patterns
**Includes**:
- Agent design principles
- Orchestration patterns
- Intent classification
- Context management
- Memory patterns
- Prompt engineering
- Recommendation algorithms
- Production considerations

**Use when**: Working on AI agent logic or backend

---

## How Steering Files Work

### Auto-Inclusion
All steering files in this directory with `inclusion: auto` in their frontmatter are automatically included when using Kiro AI assistant.

### Manual Inclusion
Files with `inclusion: manual` can be referenced explicitly when needed.

### File Match Inclusion
Files with `inclusion: fileMatch` are included when specific files are opened.

## Quick Tips

### For New Contributors
1. Start with `project-context.md` to understand the project
2. Read `development-standards.md` for coding conventions
3. Review `react-best-practices.md` if working on frontend
4. Check `agentic-ai-patterns.md` if working on AI logic

### For Specific Tasks

**Adding a new component?**
→ Read `react-best-practices.md`

**Modifying agent logic?**
→ Read `agentic-ai-patterns.md`

**Changing API endpoints?**
→ Read `development-standards.md` (API Design section)

**Adding new speakers/sessions?**
→ Read `project-context.md` (Common Tasks section)

## Updating Steering Files

When updating these files:
1. Keep them focused and actionable
2. Use examples to illustrate points
3. Update the date in comments
4. Test that guidance is still accurate
5. Keep them under 500 lines for readability

## Additional Resources

- Project documentation: `../docs/`
- Demo guide: `../../DEMO_GUIDE.md`
- Architecture details: `../../docs/ARCHITECTURE.md`
- Deployment guide: `../../DEPLOYMENT.md`

---

**Note**: These steering files help maintain consistency and quality across the codebase. Follow them when working on the project!
