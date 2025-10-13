# Next.js TODO Frontend Implementation Plan (JavaScript)

## Architecture Overview

- **Framework**: Next.js with Pages Router
- **Language**: JavaScript (ES6+)
- **UI Library**: Shadcn/ui with Tailwind CSS (modern, customizable)
- **State Management**: React Context API for auth, Zustand for tasks
- **Form Handling**: React Hook Form with validation
- **HTTP Client**: Axios for API calls
- **Date Handling**: date-fns for deadline management
- **Backend API**: FastAPI at `http://localhost:8000`

## Project Structure (Inside frontend/)

```
frontend/
├── public/                 # Static assets
│   ├── images/
│   └── favicon.ico
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # Shadcn/ui components
│   │   ├── tasks/        # Task-related components
│   │   ├── labels/       # Label-related components
│   │   └── auth/         # Auth-related components
│   ├── layouts/          # Layout components
│   │   ├── MainLayout.jsx
│   │   ├── AuthLayout.jsx
│   │   └── Navbar.jsx
│   ├── pages/            # Next.js pages (routing)
│   │   ├── _app.js
│   │   ├── _document.js
│   │   ├── index.js      # Home/Dashboard
│   │   ├── login.js
│   │   ├── signup.js
│   │   ├── tasks/
│   │   └── profile.js
│   ├── styles/           # Global styles
│   │   ├── globals.css
│   │   └── tailwind.css
│   ├── hooks/            # Custom React hooks
│   │   ├── useAuth.js
│   │   ├── useTasks.js
│   │   └── useLabels.js
│   ├── utils/            # Helper functions
│   │   ├── dateFormatter.js
│   │   ├── validators.js
│   │   └── errorHandler.js
│   ├── context/          # Context API
│   │   ├── AuthContext.jsx
│   │   └── ThemeContext.jsx
│   ├── services/         # API calls
│   │   ├── api.js        # Axios instance
│   │   ├── authService.js
│   │   ├── taskService.js
│   │   └── userService.js
│   ├── store/            # Zustand store
│   │   └── taskStore.js
│   ├── middleware/       # Auth & authorization
│   │   └── authMiddleware.js
│   ├── config/           # Configuration
│   │   └── apiConfig.js
│   └── constants/        # Constants
│       ├── routes.js
│       ├── priorities.js
│       └── apiEndpoints.js
├── .env.local            # Environment variables
├── .env.example          # Environment template
├── next.config.js        # Next.js config
├── package.json          # Dependencies
├── jsconfig.json         # JavaScript config for path aliases
├── tailwind.config.js    # Tailwind config
├── postcss.config.js     # PostCSS config
└── README.md             # Documentation
```

## Implementation Stages

### Stage 1: Project Setup & Configuration
**Goal**: Initialize Next.js project with JavaScript and dependencies

**Actions:**
- Initialize Next.js project with JavaScript (not TypeScript)
- Install dependencies:
  - UI: shadcn/ui, tailwindcss, lucide-react (icons)
  - State: zustand, react-hook-form
  - HTTP: axios
  - Utils: date-fns, clsx, tailwind-merge
  - Dev: ESLint, Prettier
- Set up Tailwind CSS configuration
- Create folder structure as specified
- Configure `.env.local` with API URL
- Set up `next.config.js` for API proxy
- Configure `jsconfig.json` for path aliases
- Initialize Shadcn/ui components

**Deliverable**: Configured Next.js project with all dependencies installed

### Stage 2: Constants & Configuration
**Goal**: Define constants and configuration files

**Actions:**
- Create `src/constants/routes.js`:
  ```javascript
  export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    SIGNUP: '/signup',
    PROFILE: '/profile',
    TASKS: '/tasks'
  };
  ```
- Create `src/constants/priorities.js`:
  ```javascript
  export const PRIORITIES = {
    HIGH: 'High',
    MEDIUM: 'Medium',
    LOW: 'Low'
  };
  ```
- Create `src/constants/apiEndpoints.js`:
  ```javascript
  export const API_ENDPOINTS = {
    AUTH: {
      SIGNUP: '/api/v1/signup',
      LOGIN: '/api/v1/login',
      LOGOUT: '/api/v1/logout',
      ME: '/api/v1/me'
    },
    TASKS: {
      BASE: '/api/v1/tasks',
      DETAIL: (id) => `/api/v1/tasks/${id}`,
      LABELS: (id) => `/api/v1/tasks/${id}/labels`
    }
  };
  ```
- Create `src/config/apiConfig.js`:
  - Base URL configuration
  - Timeout settings
  - Default headers

**Deliverable**: Well-organized constants and configuration

### Stage 3: API Configuration & Services
**Goal**: Set up API communication with FastAPI backend

**Actions:**
- Create `src/services/api.js`:
  ```javascript
  import axios from 'axios';
  
  const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json'
    }
  });
  
  // Request interceptor - attach token
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
  
  // Response interceptor - handle errors
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );
  
  export default api;
  ```
- Create `src/services/authService.js`:
  - signup(email, password, fullName)
  - login(email, password)
  - logout()
  - getCurrentUser()
  - updateProfile(data)
- Create `src/services/taskService.js`:
  - getTasks(filters)
  - getTask(id)
  - createTask(taskData)
  - updateTask(id, taskData)
  - deleteTask(id)
  - addLabel(taskId, label)
  - removeLabel(taskId, labelName)
- Create `src/services/userService.js`:
  - getUserProfile()
  - updateUserProfile(data)

**Deliverable**: Complete API service layer for backend communication

### Stage 4: Authentication Context & Middleware
**Goal**: Implement authentication system

**Actions:**
- Create `src/context/AuthContext.jsx`:
  ```javascript
  import { createContext, useState, useEffect } from 'react';
  import { authService } from '@/services/authService';
  
  export const AuthContext = createContext();
  
  export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    
    const login = async (email, password) => {
      const response = await authService.login(email, password);
      localStorage.setItem('token', response.access_token);
      const userData = await authService.getCurrentUser();
      setUser(userData);
      setIsAuthenticated(true);
      return response;
    };
    
    const logout = () => {
      localStorage.removeItem('token');
      setUser(null);
      setIsAuthenticated(false);
    };
    
    const signup = async (email, password, fullName) => {
      const response = await authService.signup(email, password, fullName);
      return response;
    };
    
    return (
      <AuthContext.Provider value={{ 
        user, 
        loading, 
        isAuthenticated, 
        login, 
        logout, 
        signup 
      }}>
        {children}
      </AuthContext.Provider>
    );
  };
  ```
- Create `src/middleware/authMiddleware.js`:
  - withAuth HOC for protected routes
  - Redirect logic for unauthenticated users
- Create `src/hooks/useAuth.js`:
  ```javascript
  import { useContext } from 'react';
  import { AuthContext } from '@/context/AuthContext';
  
  export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
      throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
  };
  ```

**Deliverable**: Working authentication system with protected routes

### Stage 5: State Management with Zustand
**Goal**: Set up global state for tasks

**Actions:**
- Create `src/store/taskStore.js`:
  ```javascript
  import { create } from 'zustand';
  import { taskService } from '@/services/taskService';
  
  export const useTaskStore = create((set, get) => ({
    tasks: [],
    loading: false,
    error: null,
    filter: { label: null, priority: null, status: null },
    
    fetchTasks: async (filters) => {
      set({ loading: true });
      try {
        const tasks = await taskService.getTasks(filters);
        set({ tasks, loading: false, error: null });
      } catch (error) {
        set({ error: error.message, loading: false });
      }
    },
    
    addTask: async (taskData) => {
      const newTask = await taskService.createTask(taskData);
      set((state) => ({ tasks: [...state.tasks, newTask] }));
    },
    
    updateTask: async (id, taskData) => {
      const updatedTask = await taskService.updateTask(id, taskData);
      set((state) => ({
        tasks: state.tasks.map((t) => t.id === id ? updatedTask : t)
      }));
    },
    
    deleteTask: async (id) => {
      await taskService.deleteTask(id);
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id)
      }));
    },
    
    setFilter: (filter) => set({ filter }),
    
    clearFilter: () => set({ filter: { label: null, priority: null, status: null } })
  }));
  ```
- Create `src/hooks/useTasks.js`:
  - Wrapper around useTaskStore
- Create `src/hooks/useLabels.js`:
  - Label-specific operations

**Deliverable**: Global state management for tasks and labels

### Stage 6: UI Components with Shadcn/ui
**Goal**: Build reusable UI components

**Actions:**
- Install Shadcn/ui components:
  - Button, Input, Card, Dialog, Select
  - Form, Label, Checkbox, Badge
  - DropdownMenu, Popover, Separator
  - Toast for notifications
- Create `src/components/ui/` (from Shadcn)
- Create `src/components/tasks/TaskCard.jsx`:
  ```javascript
  import { Card } from '@/components/ui/card';
  import { Badge } from '@/components/ui/badge';
  import { Button } from '@/components/ui/button';
  
  export const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }) => {
    return (
      <Card className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold">{task.title}</h3>
            <p className="text-sm text-gray-600">{task.description}</p>
            <div className="flex gap-2 mt-2">
              {task.labels.map((label) => (
                <Badge key={label.name} style={{ backgroundColor: label.color }}>
                  {label.name}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={() => onEdit(task)}>Edit</Button>
            <Button size="sm" variant="destructive" onClick={() => onDelete(task.id)}>
              Delete
            </Button>
          </div>
        </div>
      </Card>
    );
  };
  ```
- Create `src/components/tasks/TaskList.jsx`:
  - List of task cards
  - Empty state handling
- Create `src/components/tasks/TaskForm.jsx`:
  - Create/edit task form with React Hook Form
  - Priority selector, date picker
  - Label management
- Create `src/components/labels/LabelBadge.jsx`:
  - Display label with color
- Create `src/components/labels/LabelManager.jsx`:
  - Add/remove labels from tasks
- Create `src/components/auth/LoginForm.jsx`
- Create `src/components/auth/SignupForm.jsx`

**Deliverable**: Reusable, styled UI components

### Stage 7: Layout Components
**Goal**: Create consistent layouts

**Actions:**
- Create `src/layouts/MainLayout.jsx`:
  ```javascript
  import { Navbar } from './Navbar';
  import { useAuth } from '@/hooks/useAuth';
  import { useRouter } from 'next/router';
  import { useEffect } from 'react';
  
  export const MainLayout = ({ children, requireAuth = true }) => {
    const { isAuthenticated, loading } = useAuth();
    const router = useRouter();
    
    useEffect(() => {
      if (!loading && requireAuth && !isAuthenticated) {
        router.push('/login');
      }
    }, [loading, requireAuth, isAuthenticated, router]);
    
    if (loading) return <div>Loading...</div>;
    
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </div>
    );
  };
  ```
- Create `src/layouts/AuthLayout.jsx`:
  - Centered form layout for auth pages
- Create `src/layouts/Navbar.jsx`:
  - Logo, navigation links
  - User menu (profile, logout)
  - Responsive mobile menu

**Deliverable**: Consistent layout across all pages

### Stage 8: Pages Implementation
**Goal**: Create all application pages

**Actions:**
- Create `src/pages/_app.js`:
  ```javascript
  import '@/styles/globals.css';
  import { AuthProvider } from '@/context/AuthContext';
  import { Toaster } from '@/components/ui/toaster';
  
  export default function App({ Component, pageProps }) {
    return (
      <AuthProvider>
        <Component {...pageProps} />
        <Toaster />
      </AuthProvider>
    );
  }
  ```
- Create `src/pages/_document.js`:
  - Custom HTML document
- Create `src/pages/index.js` (Dashboard):
  - Task list with filters
  - Add task button
  - Filter by label, priority, status
- Create `src/pages/login.js`:
  - Login form
  - Redirect if authenticated
- Create `src/pages/signup.js`:
  - Signup form
  - Password validation
- Create `src/pages/profile.js`:
  - View/edit user profile (stretch goal)

**Deliverable**: Complete page routing and navigation

### Stage 9: Utilities & Helpers
**Goal**: Implement utility functions

**Actions:**
- Create `src/utils/dateFormatter.js`:
  ```javascript
  import { format, formatDistanceToNow } from 'date-fns';
  
  export const formatDate = (date) => {
    return format(new Date(date), 'MMM dd, yyyy');
  };
  
  export const formatRelativeTime = (date) => {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  };
  
  export const isOverdue = (deadline) => {
    return new Date(deadline) < new Date();
  };
  ```
- Create `src/utils/validators.js`:
  - Email validation
  - Password strength validation
  - Form field validators
- Create `src/utils/errorHandler.js`:
  - Parse API errors
  - Display user-friendly messages
- Create `src/utils/localStorage.js`:
  - Token storage helpers
  - Safe localStorage operations

**Deliverable**: Helper functions for common operations

### Stage 10: Styling & Responsiveness
**Goal**: Ensure modern, responsive design

**Actions:**
- Create `src/styles/globals.css`:
  ```css
  @tailwind base;
  @tailwind components;
  @tailwind utilities;
  
  @layer base {
    :root {
      --background: 0 0% 100%;
      --foreground: 222.2 84% 4.9%;
    }
  }
  ```
- Implement responsive design:
  - Mobile-first approach
  - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
  - Touch-friendly UI elements
- Add loading states and skeletons
- Add error boundaries
- Toast notifications for actions

**Deliverable**: Polished, responsive UI that works on all devices

### Stage 11: Core Features Implementation
**Goal**: Implement all required features

**Core Features:**
- ✅ User signup with validation
- ✅ User login with JWT token
- ✅ Secure logout (clear token)
- ✅ Create task with title, description, priority, deadline
- ✅ View all user tasks
- ✅ Update task details and status
- ✅ Delete task
- ✅ Add labels to tasks with colors
- ✅ Remove labels from tasks
- ✅ Task persistence via backend API

**Stretch Goals:**
- ✅ Filter tasks by label
- ✅ Edit user profile
- ✅ Responsive design
- ✅ Clear error messages

**Deliverable**: Full-featured TODO application

### Stage 12: Testing & Polish
**Goal**: Final testing and improvements

**Actions:**
- Test all user flows:
  - Signup → Login → Create Task → Manage Tasks → Logout
- Test form validations
- Test error handling (network errors, validation errors)
- Test responsive design on different devices
- Add loading states for async operations
- Optimize performance
- Add meta tags for SEO
- Test with actual FastAPI backend

**Deliverable**: Production-ready frontend application

### Stage 13: Documentation
**Goal**: Complete documentation

**Actions:**
- Create `README.md`:
  - Project description
  - Setup instructions
  - Environment variables
  - Available scripts
  - Technologies used
  - Features list
- Document component props with JSDoc
- Add inline code comments
- Create `.env.example` file

**Deliverable**: Comprehensive documentation

## Key Technical Decisions

- **JavaScript over TypeScript**: Simpler, no type annotations needed
- **Pages Router**: Using traditional Pages Router for specified folder structure
- **Shadcn/ui + Tailwind**: Modern, customizable UI components
- **Context + Zustand**: Auth in Context, Tasks in Zustand for optimal state management
- **React Hook Form**: Performant form handling with validation
- **Axios Interceptors**: Automatic token attachment and error handling
- **date-fns**: Lightweight date manipulation
- **Mobile-first**: Responsive design for all screen sizes
- **PropTypes**: Runtime prop validation (optional)

## API Integration Points

### Authentication Endpoints
- `POST /api/v1/signup` - User registration
- `POST /api/v1/login` - User login (get JWT token)
- `POST /api/v1/logout` - User logout
- `GET /api/v1/me` - Get current user
- `PUT /api/v1/me` - Update user profile

### Task Endpoints
- `GET /api/v1/tasks` - Get all user tasks (with filters)
- `GET /api/v1/tasks/{id}` - Get specific task
- `POST /api/v1/tasks` - Create new task
- `PUT /api/v1/tasks/{id}` - Update task
- `DELETE /api/v1/tasks/{id}` - Delete task
- `POST /api/v1/tasks/{id}/labels` - Add label to task
- `DELETE /api/v1/tasks/{id}/labels/{name}` - Remove label

## Environment Variables

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=TODO App
```

## Dependencies

### Core
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

### UI & Styling
```json
{
  "dependencies": {
    "tailwindcss": "^3.4.0",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "lucide-react": "^0.294.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.1.0"
  }
}
```

### State & Forms
```json
{
  "dependencies": {
    "zustand": "^4.4.0",
    "react-hook-form": "^7.49.0"
  }
}
```

### HTTP & Utils
```json
{
  "dependencies": {
    "axios": "^1.6.0",
    "date-fns": "^3.0.0"
  }
}
```

### Dev Dependencies
```json
{
  "devDependencies": {
    "eslint": "^8.55.0",
    "eslint-config-next": "^14.0.0",
    "prettier": "^3.1.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32"
  }
}
```

## Next Steps After Implementation

1. Start Next.js dev server: `npm run dev`
2. Connect to running FastAPI backend at `http://localhost:8000`
3. Test all features end-to-end
4. Deploy to Vercel/Netlify
5. Create demo video for submission



