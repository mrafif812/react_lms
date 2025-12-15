# React CRUD Application

A full-stack React application built with Vite, featuring role-based authentication, protected routes, and a comprehensive routing system. The application supports multiple user roles (Admin, Student, Instructor) with role-specific dashboards and protected routes.

## Project Overview

This is a React application that implements a complete authentication system with role-based access control (RBAC). The application uses React Router for navigation, React Query for server state management, and Axios for API communication.

## Project Flow

### 1. Application Entry Point
- **`main.jsx`**: Initializes the React application and sets up the router
- **`App.jsx`**: Root component that may handle initial user state checks

### 2. Authentication Flow

#### Login/Registration
1. User visits `/login` or `/register` (public routes)
2. `PublicLayout` component checks if user is already authenticated
3. If authenticated, user is redirected to home page (`/`)
4. If not authenticated, login/register form is displayed
5. Upon successful login/registration:
   - Access token is stored in `localStorage`
   - User data is fetched and cached using React Query
   - User is redirected based on their role

#### Protected Routes Access
1. User attempts to access a protected route
2. `ProtectedLayout` component checks for access token in `localStorage`
3. If no token exists, user is redirected to `/login`
4. If token exists, `useUser` hook fetches current user data
5. Based on user's role, automatic redirection occurs:
   - Admin → `/admin/dashboard`
   - Student → `/student/dashboard`
   - Instructor → `/instructor/dashboard`

#### Role-Based Route Protection
1. User navigates to a role-specific route (e.g., `/admin/dashboard`)
2. `RoleProtectedLayout` component verifies user's role
3. If user has the required role, route is accessible
4. If user lacks the required role, "Access Denied" message is shown

### 3. API Communication Flow
1. All API requests go through `src/api/api.js` (Axios instance)
2. Request interceptor automatically adds Bearer token to headers
3. Response interceptor handles 401/403 errors by clearing token
4. API functions in `src/api/auth/auth.js` handle authentication endpoints

## Router Structure

The application uses **React Router v6** with `createBrowserRouter` for route configuration. The router is defined in `src/router/router.jsx`.

### Router Architecture

```
/
├── / (ProtectedLayout)
│   ├── / (index - HomePage)
│   ├── /admin/dashboard (RoleProtectedLayout - admin only)
│   │   ├── /admin/dashboard (index - AdminDashboard)
│   │   └── /admin/dashboard/add-course (AdminDashboard)
│   ├── /student/dashboard (RoleProtectedLayout - student only)
│   │   └── /student/dashboard (index - StudentDashboard)
│   └── /instructor/dashboard (RoleProtectedLayout - instructor only)
│       └── /instructor/dashboard (index - InstructorDashboard)
├── /login (PublicLayout)
│   └── /login (index - SignIn)
└── /register (PublicLayout)
    └── /register (index - Register)
```

### Route Components Explained

#### 1. **ProtectedLayout** (`src/pages/auth/ProtectedLayout.jsx`)
- **Purpose**: Wraps all authenticated routes
- **Functionality**:
  - Checks for `accessToken` in `localStorage`
  - Redirects to `/login` if no token exists
  - Fetches current user data using `useUser` hook
  - Handles authentication errors by clearing token and redirecting
  - Automatically redirects users to role-specific dashboards when accessing root (`/`)
  - Renders `Topbar` and `Footer` components for authenticated pages
  - Uses `<Outlet />` to render child routes

#### 2. **PublicLayout** (`src/pages/auth/PublicLayout.jsx`)
- **Purpose**: Wraps public routes (login, register)
- **Functionality**:
  - Checks if user is already authenticated
  - Redirects authenticated users to home page (`/`)
  - Prevents authenticated users from accessing login/register pages
  - Renders child routes using `<Outlet />`

#### 3. **RoleProtectedLayout** (`src/pages/auth/RoleProtectedLayout.jsx`)
- **Purpose**: Protects role-specific routes
- **Props**: `allowedRoles` - Array of roles that can access the route
- **Functionality**:
  - Uses `useHasAnyRole` hook to check if user has required role
  - Shows "Access Denied" message if user lacks required role
  - Provides navigation back to login if access is denied
  - Renders child routes using `<Outlet />` if access is granted

### Route Configuration Details

```javascript
// Root route with ProtectedLayout
{
  path: '/',
  element: <ProtectedLayout />,
  children: [
    // Home page
    { index: true, element: <HomePage /> },
    
    // Admin routes (nested with RoleProtectedLayout)
    {
      path: 'admin/dashboard',
      element: <RoleProtectedLayout allowedRoles={['admin']} />,
      children: [...]
    },
    // Similar structure for student and instructor routes
  ]
}

// Public routes
{
  path: '/login',
  element: <PublicLayout />,
  children: [{ index: true, element: <SignIn /> }]
}
```

## Authentication System

The authentication system is built using a combination of React Query, custom hooks, and API services.

### Authentication Components

#### 1. **API Layer** (`src/api/auth/auth.js`)

Three main authentication functions:

- **`login(payload)`**: 
  - Sends POST request to `/login` endpoint
  - Payload: `{ email, password }`
  - Returns response with access token

- **`registerUser(payload)`**:
  - Sends POST request to `/register` endpoint
  - Payload: `{ name, email, password, password_confirmation }`
  - Returns response with access token

- **`getCurrentUser()`**:
  - Sends GET request to `/user` endpoint
  - Requires authentication token (added automatically by interceptor)
  - Returns current user data including roles

#### 2. **API Configuration** (`src/api/api.js`)

- **Base URL**: `https://react_crud.com/api`
- **Request Interceptor**:
  - Automatically retrieves `accessToken` from `localStorage`
  - Adds `Authorization: Bearer <token>` header to all requests
  - Ensures authenticated requests include the token

- **Response Interceptor**:
  - Handles 401 (Unauthorized) and 403 (Forbidden) errors
  - Automatically removes `accessToken` from `localStorage` on authentication failure
  - Prevents unauthorized access attempts

#### 3. **Authentication Hooks** (`src/hooks/authHooks.js`)

##### `useLogin()`
- **Type**: Mutation hook (React Query)
- **Functionality**:
  - Handles user login
  - On success: Stores token in `localStorage` and invalidates user query
  - On error: Logs error to console
- **Usage**: `const loginMutation = useLogin(); loginMutation.mutate({ email, password })`

##### `useRegister()`
- **Type**: Mutation hook (React Query)
- **Functionality**:
  - Handles user registration
  - On success: Stores token in `localStorage` and invalidates user query
  - On error: Logs error to console
- **Usage**: `const registerMutation = useRegister(); registerMutation.mutate({ name, email, password, password_confirmation })`

##### `useUser()`
- **Type**: Query hook (React Query)
- **Functionality**:
  - Fetches current user data from `/user` endpoint
  - Query key: `['user']`
  - Retry disabled (fails immediately on error)
  - Automatically refetches when query is invalidated
- **Returns**: `{ data, error, isPending }`
- **Usage**: `const { data: user, error, isPending } = useUser()`

##### `useGetCurrentRole()`
- **Type**: Custom hook
- **Functionality**:
  - Extracts the first role from current user data
  - Returns `user?.roles?.[0]`
- **Usage**: `const role = useGetCurrentRole()`

##### `useHasAnyRole(roles)`
- **Type**: Custom hook
- **Parameters**: `roles` - Array of allowed role strings
- **Functionality**:
  - Checks if current user has any of the specified roles
  - Returns `true` if user's role matches, `false` otherwise
- **Usage**: `const hasAccess = useHasAnyRole(['admin', 'instructor'])`

##### `redirectByRole(role)`
- **Type**: Utility function
- **Functionality**:
  - Maps user roles to their respective dashboard routes
  - Returns redirect path based on role:
    - `'admin'` → `'/admin/dashboard'`
    - `'student'` → `'/student/dashboard'`
    - `'instructor'` → `'/instructor/dashboard'`
    - No role → `'/login'`

### Authentication Flow Diagram

```
User Action → Component → Hook → API → Response → State Update → Navigation
```

1. **Login Flow**:
   ```
   User submits login form
   → useLogin().mutate()
   → login() API call
   → Token received
   → Token stored in localStorage
   → User query invalidated
   → ProtectedLayout detects user
   → Redirect to role-specific dashboard
   ```

2. **Route Protection Flow**:
   ```
   User navigates to protected route
   → ProtectedLayout checks localStorage
   → useUser() fetches current user
   → RoleProtectedLayout checks role
   → Access granted/denied
   ```

3. **Token Management**:
   ```
   Token stored in localStorage
   → Axios interceptor adds to headers
   → API validates token
   → 401/403 response
   → Interceptor removes token
   → User redirected to login
   ```

### Security Features

1. **Token Storage**: Access tokens stored in `localStorage` (consider using `httpOnly` cookies for production)
2. **Automatic Token Injection**: All API requests automatically include Bearer token
3. **Token Expiration Handling**: 401/403 responses trigger automatic logout
4. **Route Protection**: Multiple layers of protection (ProtectedLayout + RoleProtectedLayout)
5. **Public Route Protection**: Authenticated users cannot access login/register pages

## Project Structure

```
src/
├── api/
│   ├── api.js              # Axios instance with interceptors
│   └── auth/
│       └── auth.js         # Authentication API functions
├── components/
│   └── layout/             # Layout components (Topbar, Footer, etc.)
├── hooks/
│   └── authHooks.js       # Authentication React Query hooks
├── pages/
│   ├── admin/             # Admin-specific pages
│   ├── auth/              # Authentication pages and layouts
│   ├── instructor/        # Instructor-specific pages
│   └── students/          # Student-specific pages
├── router/
│   └── router.jsx         # React Router configuration
└── App.jsx                # Root component
```

## Technologies Used

- **React**: UI library
- **Vite**: Build tool and dev server
- **React Router**: Client-side routing
- **React Query (@tanstack/react-query)**: Server state management
- **Axios**: HTTP client
- **localStorage**: Token storage

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. The application will be available at `http://localhost:5173`

## Environment Setup

Ensure your API base URL is correctly configured in `src/api/api.js`. Currently set to `https://react_crud.com/api`.

## Notes

- The application uses React Query for efficient data fetching and caching
- All protected routes require authentication
- Role-based access control ensures users only access authorized routes
- Token-based authentication with automatic token management
- Error handling for expired or invalid tokens
