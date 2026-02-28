---
inclusion: auto
---

# React Best Practices for DevSparks Networking Copilot

## Component Design

### Functional Components with Hooks
Always use functional components with hooks, not class components:

```javascript
// ✅ GOOD
export default function ProfileSetup({ profile, onSave }) {
  const [formData, setFormData] = useState({});
  
  return <div>...</div>;
}

// ❌ BAD
class ProfileSetup extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
}
```

### Component Structure
Follow this consistent structure:

```javascript
import { useState, useEffect } from 'react';

export default function ComponentName({ prop1, prop2 }) {
  // 1. State declarations
  const [state, setState] = useState(initialValue);
  
  // 2. Effects
  useEffect(() => {
    // side effects
  }, [dependencies]);
  
  // 3. Event handlers
  const handleClick = () => {
    // logic
  };
  
  // 4. Helper functions
  const formatData = (data) => {
    return data;
  };
  
  // 5. Early returns for loading/error states
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  // 6. Main render
  return (
    <div className="component-name">
      {/* JSX */}
    </div>
  );
}
```

## State Management

### useState Best Practices

```javascript
// ✅ GOOD: Descriptive names
const [isLoading, setIsLoading] = useState(false);
const [userProfile, setUserProfile] = useState(null);

// ❌ BAD: Unclear names
const [flag, setFlag] = useState(false);
const [data, setData] = useState(null);
```

### State Updates

```javascript
// ✅ GOOD: Functional updates for state based on previous state
setCount(prevCount => prevCount + 1);

// ❌ BAD: Direct state reference
setCount(count + 1);

// ✅ GOOD: Immutable updates for objects
setProfile(prev => ({ ...prev, name: newName }));

// ❌ BAD: Mutating state
profile.name = newName;
setProfile(profile);
```

### Derived State
Compute values instead of storing them:

```javascript
// ✅ GOOD: Compute on render
const fullName = `${firstName} ${lastName}`;
const hasRecommendations = recommendations?.length > 0;

// ❌ BAD: Storing derived state
const [fullName, setFullName] = useState('');
useEffect(() => {
  setFullName(`${firstName} ${lastName}`);
}, [firstName, lastName]);
```

## useEffect Best Practices

### Dependency Arrays

```javascript
// ✅ GOOD: All dependencies listed
useEffect(() => {
  fetchData(userId, filter);
}, [userId, filter]);

// ❌ BAD: Missing dependencies
useEffect(() => {
  fetchData(userId, filter);
}, [userId]); // filter is missing!

// ✅ GOOD: Empty array for mount-only
useEffect(() => {
  initializeApp();
}, []);
```

### Cleanup Functions

```javascript
// ✅ GOOD: Cleanup subscriptions
useEffect(() => {
  const subscription = api.subscribe(data => {
    setData(data);
  });
  
  return () => {
    subscription.unsubscribe();
  };
}, []);
```

### Avoid useEffect When Not Needed

```javascript
// ❌ BAD: Unnecessary effect
const [count, setCount] = useState(0);
const [doubled, setDoubled] = useState(0);

useEffect(() => {
  setDoubled(count * 2);
}, [count]);

// ✅ GOOD: Just compute it
const [count, setCount] = useState(0);
const doubled = count * 2;
```

## Props

### Destructuring Props

```javascript
// ✅ GOOD: Destructure in function signature
export default function Dashboard({ profile, recommendations, onRefresh }) {
  return <div>...</div>;
}

// ❌ BAD: Using props object
export default function Dashboard(props) {
  return <div>{props.profile.name}</div>;
}
```

### Default Props

```javascript
// ✅ GOOD: Default values in destructuring
export default function Button({ 
  text = 'Click me', 
  variant = 'primary',
  onClick 
}) {
  return <button className={variant} onClick={onClick}>{text}</button>;
}
```

### Prop Drilling
Avoid deep prop drilling - lift state or use context:

```javascript
// ❌ BAD: Prop drilling through many levels
<App>
  <Parent profile={profile}>
    <Child profile={profile}>
      <GrandChild profile={profile} />
    </Child>
  </Parent>
</App>

// ✅ GOOD: Lift state to common ancestor
export default function App() {
  const [profile, setProfile] = useState(null);
  
  return (
    <>
      <ProfileSetup onSave={setProfile} />
      <Dashboard profile={profile} />
      <ChatInterface profile={profile} />
    </>
  );
}
```

## Event Handlers

### Naming Convention

```javascript
// ✅ GOOD: handle prefix for handlers
const handleSubmit = (e) => {
  e.preventDefault();
  // logic
};

const handleInputChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

// ❌ BAD: Unclear names
const submit = () => {};
const change = () => {};
```

### Prevent Default

```javascript
// ✅ GOOD: Prevent default for forms
const handleSubmit = (e) => {
  e.preventDefault();
  submitForm();
};

<form onSubmit={handleSubmit}>
```

### Inline Functions
Avoid inline functions in JSX when possible:

```javascript
// ❌ BAD: Creates new function on every render
<button onClick={() => handleClick(id)}>Click</button>

// ✅ GOOD: Use useCallback or extract to handler
const handleButtonClick = useCallback(() => {
  handleClick(id);
}, [id]);

<button onClick={handleButtonClick}>Click</button>
```

## Conditional Rendering

### Logical AND

```javascript
// ✅ GOOD: Logical AND for conditional rendering
{isLoading && <Spinner />}
{error && <ErrorMessage error={error} />}
{recommendations?.length > 0 && <RecommendationList items={recommendations} />}

// ❌ BAD: Ternary when not needed
{isLoading ? <Spinner /> : null}
```

### Ternary Operator

```javascript
// ✅ GOOD: Ternary for either/or
{isLoading ? <Spinner /> : <Content />}

// ✅ GOOD: Early return for complex conditions
if (!profile) {
  return <div className="empty-state">Please set up your profile first</div>;
}

return <Dashboard profile={profile} />;
```

## Lists and Keys

### Unique Keys

```javascript
// ✅ GOOD: Use unique IDs
{people.map(person => (
  <PersonCard key={person.id} person={person} />
))}

// ❌ BAD: Using index as key (only if list never changes)
{people.map((person, index) => (
  <PersonCard key={index} person={person} />
))}
```

## Forms

### Controlled Components

```javascript
// ✅ GOOD: Controlled input
const [name, setName] = useState('');

<input 
  type="text"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

// ❌ BAD: Uncontrolled input
<input type="text" />
```

### Form State Management

```javascript
// ✅ GOOD: Single state object for form
const [formData, setFormData] = useState({
  name: '',
  email: '',
  skills: ''
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};
```

## Performance Optimization

### React.memo
Memoize components that receive same props:

```javascript
// ✅ GOOD: Memoize expensive components
const PersonCard = React.memo(({ person }) => {
  return (
    <div className="person-card">
      <h4>{person.name}</h4>
      <p>{person.role}</p>
    </div>
  );
});
```

### useMemo
Memoize expensive computations:

```javascript
// ✅ GOOD: Memoize expensive calculations
const sortedPeople = useMemo(() => {
  return people.sort((a, b) => b.score - a.score);
}, [people]);

// ❌ BAD: Recalculating on every render
const sortedPeople = people.sort((a, b) => b.score - a.score);
```

### useCallback
Memoize callback functions:

```javascript
// ✅ GOOD: Memoize callbacks passed to children
const handleSave = useCallback((data) => {
  saveProfile(data);
}, []);

<ProfileForm onSave={handleSave} />
```

## Accessibility

### Semantic HTML

```javascript
// ✅ GOOD: Semantic elements
<button onClick={handleClick}>Submit</button>
<nav>...</nav>
<main>...</main>

// ❌ BAD: Divs for everything
<div onClick={handleClick}>Submit</div>
```

### ARIA Labels

```javascript
// ✅ GOOD: ARIA labels for screen readers
<button aria-label="Close dialog" onClick={onClose}>
  ×
</button>

<input 
  type="text"
  aria-label="Search speakers"
  placeholder="Search..."
/>
```

### Keyboard Navigation

```javascript
// ✅ GOOD: Handle keyboard events
const handleKeyDown = (e) => {
  if (e.key === 'Enter') {
    handleSubmit();
  }
  if (e.key === 'Escape') {
    handleClose();
  }
};

<input onKeyDown={handleKeyDown} />
```

## Error Boundaries

### Create Error Boundary Component

```javascript
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children;
  }
}

// Usage
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

## API Calls

### Async/Await Pattern

```javascript
// ✅ GOOD: Proper error handling
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/data');
      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  fetchData();
}, []);
```

## File Organization

### Component Files

```javascript
// ProfileSetup.jsx
import { useState, useEffect } from 'react';

export default function ProfileSetup({ profile, onSave }) {
  // Component logic
}
```

### Index Files
Use index files for cleaner imports:

```javascript
// components/index.js
export { default as ProfileSetup } from './ProfileSetup';
export { default as Dashboard } from './Dashboard';
export { default as ChatInterface } from './ChatInterface';

// Usage
import { ProfileSetup, Dashboard, ChatInterface } from './components';
```

## Common Pitfalls to Avoid

### 1. Infinite Loops

```javascript
// ❌ BAD: Infinite loop
useEffect(() => {
  setCount(count + 1);
}, [count]); // Updates count, triggers effect again

// ✅ GOOD: Proper dependency
useEffect(() => {
  fetchData();
}, [userId]); // Only runs when userId changes
```

### 2. Stale Closures

```javascript
// ❌ BAD: Stale closure
useEffect(() => {
  const timer = setInterval(() => {
    setCount(count + 1); // count is stale
  }, 1000);
  return () => clearInterval(timer);
}, []); // Empty deps means count never updates

// ✅ GOOD: Functional update
useEffect(() => {
  const timer = setInterval(() => {
    setCount(prev => prev + 1); // Always current
  }, 1000);
  return () => clearInterval(timer);
}, []);
```

### 3. Direct State Mutation

```javascript
// ❌ BAD: Mutating state
const addItem = (item) => {
  items.push(item);
  setItems(items);
};

// ✅ GOOD: Creating new array
const addItem = (item) => {
  setItems([...items, item]);
};
```

## Testing

### Component Testing

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import ProfileSetup from './ProfileSetup';

test('renders profile form', () => {
  render(<ProfileSetup onSave={jest.fn()} />);
  
  expect(screen.getByLabelText('Name')).toBeInTheDocument();
  expect(screen.getByLabelText('Skills')).toBeInTheDocument();
});

test('calls onSave when form submitted', () => {
  const handleSave = jest.fn();
  render(<ProfileSetup onSave={handleSave} />);
  
  fireEvent.change(screen.getByLabelText('Name'), {
    target: { value: 'John Doe' }
  });
  
  fireEvent.click(screen.getByText('Save Profile'));
  
  expect(handleSave).toHaveBeenCalled();
});
```

## Summary Checklist

✅ Use functional components with hooks
✅ Destructure props in function signature
✅ Use meaningful state variable names
✅ Include all dependencies in useEffect
✅ Avoid unnecessary useEffect
✅ Use unique keys for lists
✅ Implement proper error handling
✅ Add accessibility attributes
✅ Memoize expensive operations
✅ Clean up effects (subscriptions, timers)
✅ Use semantic HTML
✅ Handle loading and error states
✅ Prevent default on form submissions
✅ Use controlled components for forms

---

**Remember**: Write React code that is readable, maintainable, and performant. Prioritize user experience and accessibility.
