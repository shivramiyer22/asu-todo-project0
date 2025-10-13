# TODO Frontend Application

A modern, responsive Next.js frontend application for task management with user authentication, built with JavaScript and styled with Shadcn/ui components.

## 🚀 Features

### Core Features
- ✅ **User Authentication**
  - Sign up with email and password
  - Secure login with JWT tokens
  - Protected routes and session management
  - Profile management

- ✅ **Task Management**
  - Create, read, update, and delete tasks
  - Task prioritization (High, Medium, Low)
  - Task status tracking (Complete/Incomplete)
  - Deadline management with overdue indicators
  - Rich task descriptions

- ✅ **Labeling System**
  - Create custom labels with colors
  - Assign multiple labels to tasks
  - Filter tasks by labels
  - Visual label badges

- ✅ **Search & Filtering**
  - Search tasks by title/description
  - Filter by priority
  - Filter by status
  - Filter by labels
  - Clear all filters

- ✅ **Dashboard & Statistics**
  - Total tasks counter
  - Completed tasks counter
  - Overdue tasks counter
  - Responsive task cards

### UI/UX Features
- ✅ Modern, clean interface with Shadcn/ui components
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Loading states and skeletons
- ✅ Toast notifications for user feedback
- ✅ Form validation with error messages
- ✅ Empty states for better UX

---

## 🛠️ Technology Stack

### Core Technologies
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **JavaScript (ES6+)** - Programming language

### UI & Styling
- **Shadcn/ui** - Component library
- **Tailwind CSS 4** - Utility-first CSS
- **Lucide React** - Icon library
- **Radix UI** - Headless UI components

### State Management
- **Zustand** - Lightweight state management for tasks
- **React Context** - Authentication state

### Forms & Validation
- **React Hook Form** - Form handling
- **Sonner** - Toast notifications

### HTTP & Data
- **Axios** - HTTP client
- **date-fns** - Date manipulation

---

## 📁 Project Structure

```
frontend/
├── public/                    # Static assets
├── src/
│   ├── app/                   # Next.js App Router pages
│   │   ├── layout.js          # Root layout
│   │   ├── page.js            # Dashboard page
│   │   ├── login/             # Login page
│   │   ├── signup/            # Signup page
│   │   └── profile/           # Profile page
│   ├── components/            # Reusable components
│   │   ├── ui/                # Shadcn/ui components
│   │   ├── tasks/             # Task-related components
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── TaskForm.jsx
│   │   └── auth/              # Auth-related components
│   │       ├── LoginForm.jsx
│   │       └── SignupForm.jsx
│   ├── layouts/               # Layout components
│   │   ├── MainLayout.jsx
│   │   ├── AuthLayout.jsx
│   │   └── Navbar.jsx
│   ├── context/               # React Context providers
│   │   └── AuthContext.jsx
│   ├── store/                 # Zustand stores
│   │   └── taskStore.js
│   ├── services/              # API services
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── taskService.js
│   │   └── userService.js
│   ├── hooks/                 # Custom hooks
│   │   ├── useTasks.js
│   │   └── useLabels.js
│   ├── utils/                 # Utility functions
│   │   ├── dateFormatter.js
│   │   ├── validators.js
│   │   └── errorHandler.js
│   ├── constants/             # Constants
│   │   ├── routes.js
│   │   ├── priorities.js
│   │   ├── status.js
│   │   └── apiEndpoints.js
│   ├── config/                # Configuration
│   │   └── apiConfig.js
│   └── middleware/            # Middleware
│       └── authMiddleware.js
├── .env.local                 # Environment variables
├── .env.example               # Environment template
├── next.config.mjs            # Next.js configuration
├── tailwind.config.js         # Tailwind configuration
├── jsconfig.json              # JavaScript configuration
└── package.json               # Dependencies
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.x or higher
- **npm** or **yarn**
- **Backend API** running on `http://localhost:8000`

### Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure environment variables in `.env.local`:**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   NEXT_PUBLIC_APP_NAME=TODO App
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

---

## 📜 Available Scripts

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 🔌 API Integration

The frontend communicates with the FastAPI backend using Axios. All API calls go through the centralized `api.js` service.

### API Configuration

Located in `src/services/api.js`:
- Automatic JWT token attachment
- Request/response interceptors
- Error handling
- 401 redirect to login

### Environment Variables

```env
# API Base URL
NEXT_PUBLIC_API_URL=http://localhost:8000

# App Name
NEXT_PUBLIC_APP_NAME=TODO App
```

---

## 🔐 Authentication Flow

### Sign Up
1. User fills out registration form
2. Form validation checks
3. API request to `/api/v1/signup`
4. Redirect to login page

### Login
1. User enters credentials
2. API request to `/api/v1/login`
3. Store JWT token in localStorage
4. Fetch user data
5. Redirect to dashboard

### Logout
1. API request to `/api/v1/logout`
2. Clear token from localStorage
3. Clear auth state
4. Redirect to login page

### Protected Routes
- Dashboard (`/`)
- Profile (`/profile`)
- Tasks (all task pages)

Routes automatically redirect to `/login` if user is not authenticated.

---

## 📊 State Management

### Authentication State (React Context)
- User data
- Authentication status
- Loading state
- Login/logout/signup methods

### Task State (Zustand)
- Tasks array
- Loading state
- Error state
- Filters
- CRUD operations

---

## 🎨 Component Architecture

### Client Components
All interactive components use the `'use client'` directive:
- Context providers
- Components with hooks
- Components with event handlers
- Forms and inputs

### Server Components
- Configuration files
- Constants
- Utility functions
- Service layers (API calls)

---

## 🧪 Testing

### Manual Testing
Follow the test plan in `fastapi_backend_implementation.plan.md`:
- User authentication flow
- Task CRUD operations
- Filtering and search
- Profile management
- Responsive design

### Automated Testing (Future)
```bash
# Install Playwright
npm install --save-dev @playwright/test
npx playwright install

# Run E2E tests
npm run test:e2e
```

---

## 🐛 Troubleshooting

### Common Issues

**Issue: "Module not found" errors**
```bash
# Clear Next.js cache and reinstall
rm -rf .next node_modules
npm install
```

**Issue: API connection fails**
- Ensure backend is running on `http://localhost:8000`
- Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
- Verify CORS is configured in backend

**Issue: "use client" directive errors**
- All files using React hooks must have `'use client'` at the top
- Check imports are from `next/navigation` not `next/router`

---

## 📦 Dependencies

### Production Dependencies
```json
{
  "next": "15.5.4",
  "react": "19.1.0",
  "react-dom": "19.1.0",
  "axios": "^1.12.2",
  "zustand": "^5.0.8",
  "react-hook-form": "^7.65.0",
  "date-fns": "^4.1.0",
  "lucide-react": "^0.545.0",
  "sonner": "^1.7.4",
  "@radix-ui/react-*": "Various versions"
}
```

### Development Dependencies
```json
{
  "tailwindcss": "^4",
  "eslint": "^9",
  "prettier": "^3.6.2",
  "autoprefixer": "^10.4.21"
}
```

---

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Manual Deployment
```bash
# Build the application
npm run build

# Start production server
npm start
```

### Environment Variables for Production
Set these in your deployment platform:
- `NEXT_PUBLIC_API_URL` - Your production API URL

---

## 📝 Code Quality

### Linting
```bash
# Run ESLint
npm run lint

# Auto-fix issues
npm run lint -- --fix
```

### Best Practices
- All components use prop validation
- Error boundaries for error handling
- Loading states for async operations
- Responsive design patterns
- Accessible UI components

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Create a pull request

---

## 📄 License

This project is part of the ASU TODO project assignment.

---

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the backend API documentation
3. Check browser console for errors
4. Verify environment variables are set correctly

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com)

---

**Built with ❤️ using Next.js and modern web technologies**