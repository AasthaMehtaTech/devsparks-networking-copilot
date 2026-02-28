---
inclusion: auto
---

# Development Standards for DevSparks Networking Copilot

## Project Overview
This is an agentic AI system for conference networking built with React, Node.js, and AWS Bedrock. Follow these standards to maintain code quality and consistency.

## Code Style

### JavaScript/React
- Use ES6+ features (arrow functions, destructuring, async/await)
- Prefer functional components with hooks over class components
- Use meaningful variable names (e.g., `userProfile` not `up`)
- Keep functions small and focused (max 50 lines)
- Add JSDoc comments for complex functions

### File Organization
```
frontend/
  src/
    components/     # React components
    index.css       # Global styles
    App.jsx         # Main app component
    main.jsx        # Entry point

backend/
  agent/            # AI agent logic
  routes/           # API routes
  services/         # Business logic
  data/             # Seed data
  server.js         # Express server
```

## Naming Conventions

### Files
- Components: PascalCase (e.g., `ProfileSetup.jsx`)
- Services: camelCase (e.g., `recommendation-engine.js`)
- Routes: kebab-case (e.g., `agent.js`)

### Variables
- Constants: UPPER_SNAKE_CASE (e.g., `MAX_RECOMMENDATIONS`)
- Functions: camelCase (e.g., `generateRecommendations`)
- Components: PascalCase (e.g., `ChatInterface`)
- Private methods: prefix with underscore (e.g., `_calculateScore`)

## API Design

### REST Endpoints
- Use RESTful conventions
- Plural nouns for resources: `/api/profiles`, `/api/sessions`
- Use HTTP methods correctly: GET, POST, PUT, DELETE
- Return consistent JSON structure:
```javascript
{
  success: true,
  data: {...},
  error: null
}
```

### Error Handling
```javascript
try {
  // operation
} catch (error) {
  console.error('Context:', error);
  res.status(500).json({ 
    success: false, 
    error: error.message 
  });
}
```

## React Best Practices

### Component Structure
```javascript
// 1. Imports
import { useState, useEffect } from 'react';

// 2. Component definition
export default function ComponentName({ props }) {
  // 3. State
  const [state, setState] = useState(initial);
  
  // 4. Effects
  useEffect(() => {
    // side effects
  }, [dependencies]);
  
  // 5. Handlers
  const handleAction = () => {
    // logic
  };
  
  // 6. Render
  return (
    <div>...</div>
  );
}
```

### State Management
- Use `useState` for local state
- Lift state up when shared between components
- Keep state minimal and derived values computed
- Use `useEffect` for side effects only

### Props
- Destructure props in function signature
- Provide default values when appropriate
- Document expected prop types in comments

## Backend Best Practices

### Agent Architecture
- Keep agents focused on single responsibility
- Use orchestrator for multi-step workflows
- Store context in memory service
- Make agents testable and mockable

### Service Layer
```javascript
export class ServiceName {
  constructor() {
    // initialize
  }
  
  async operation(params) {
    // validate input
    // perform operation
    // return result
  }
}
```

### Error Handling
- Always use try-catch for async operations
- Log errors with context
- Return user-friendly error messages
- Don't expose internal errors to frontend

## CSS Best Practices

### Organization
- Global styles in `index.css`
- Use semantic class names (e.g., `.chat-message` not `.msg`)
- Group related styles together
- Add comments for complex sections

### Responsive Design
```css
/* Mobile first */
.element {
  /* base styles */
}

/* Tablet */
@media (min-width: 768px) {
  .element {
    /* tablet styles */
  }
}

/* Desktop */
@media (min-width: 1200px) {
  .element {
    /* desktop styles */
  }
}
```

### Colors
- Use CSS variables for theme colors
- Primary: #667eea
- Secondary: #764ba2
- Text: #333
- Light text: #666
- Border: #e0e0e0

## Testing Guidelines

### What to Test
- API endpoints (happy path and errors)
- Agent intent classification
- Recommendation scoring algorithm
- Component rendering
- User interactions

### Test Structure
```javascript
describe('Feature', () => {
  it('should do something', () => {
    // arrange
    // act
    // assert
  });
});
```

## Git Workflow

### Commit Messages
```
type(scope): description

- feat: new feature
- fix: bug fix
- docs: documentation
- style: formatting
- refactor: code restructuring
- test: adding tests
- chore: maintenance
```

### Branch Naming
- `feature/description`
- `fix/bug-description`
- `docs/update-readme`

## Performance

### Frontend
- Lazy load components when possible
- Memoize expensive computations
- Debounce user input
- Optimize images and assets

### Backend
- Cache frequently accessed data
- Use connection pooling
- Implement rate limiting
- Monitor API response times

## Security

### Input Validation
- Validate all user input
- Sanitize data before storage
- Use parameterized queries
- Implement CORS properly

### Authentication (Future)
- Use JWT tokens
- Store secrets in environment variables
- Implement rate limiting
- Use HTTPS in production

## Documentation

### Code Comments
- Explain WHY, not WHAT
- Document complex algorithms
- Add JSDoc for public APIs
- Keep comments up to date

### README Updates
- Document new features
- Update setup instructions
- Add troubleshooting tips
- Include examples

## Deployment

### Pre-deployment Checklist
- [ ] All tests passing
- [ ] No console errors
- [ ] Environment variables set
- [ ] Build succeeds
- [ ] Performance tested
- [ ] Security reviewed

### Environment Variables
- Never commit `.env` files
- Document all required variables
- Use different values per environment
- Rotate secrets regularly

## Agentic AI Specific

### Agent Design
- Single responsibility per agent
- Clear input/output contracts
- Stateless when possible
- Testable with mocks

### Prompt Engineering
- Be specific and clear
- Provide context
- Use examples
- Test with edge cases

### Memory Management
- Store only necessary context
- Implement cleanup for old data
- Consider privacy implications
- Make memory queryable

## Code Review Checklist

- [ ] Follows naming conventions
- [ ] Proper error handling
- [ ] No hardcoded values
- [ ] Responsive design
- [ ] Accessible (ARIA labels)
- [ ] Performance optimized
- [ ] Security considered
- [ ] Documentation updated

## Resources

- React Docs: https://react.dev
- Express Best Practices: https://expressjs.com/en/advanced/best-practice-performance.html
- AWS Bedrock: https://docs.aws.amazon.com/bedrock/
- MDN Web Docs: https://developer.mozilla.org

---

**Remember**: Write code for humans first, computers second. Prioritize readability and maintainability.
