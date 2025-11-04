import SignIn from '../pages/auth/SignIn'
import Register from '../pages/auth/Register'
import {ProtectedLayout} from '../pages/auth/ProtectedLayout'
import {PublicLayout} from '../pages/auth/PublicLayout'
import HomePage from '../pages/students/homepage/HomePage'
import {RoleProtectedLayout} from '../pages/auth/RoleProtectedLayout'
import {AdminDashboard} from '../pages/admin/dashboard/AdminDashboard'
import {StudentDashboard} from '../pages/students/dashboard/StudentDashboard'
import {InstructorDashboard} from '../pages/instructor/dashboard/InstructorDashboard'
import { createBrowserRouter } from 'react-router'

const router = createBrowserRouter([
    {
        path: '/',
        element: <ProtectedLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            // Admin routes
            {
                path: 'admin/dashboard',
                element: <RoleProtectedLayout allowedRoles={['admin']} />, 
                children: [
                    {
                        index: true,
                        element: <AdminDashboard />,
                    },
                    {
                        path: 'add-course',
                        element: <AdminDashboard />,
                    },
                ],
            },
            // Student routes
            {
                path: 'student/dashboard',
                element: <RoleProtectedLayout allowedRoles={['student']} />,
                children: [
                    {
                        index: true,
                        element: <StudentDashboard />,
                    },
                ],
            },
            // Instructor routes
            {
                path: 'instructor/dashboard',
                element: <RoleProtectedLayout allowedRoles={['instructor']} />,
                children: [
                    {
                        index: true,
                        element: <InstructorDashboard />,
                    },
                ],
            },
        ],
    },
    {
        path: '/login',
        element: <PublicLayout />,
        children: [
            {
                index: true,
                element: <SignIn />,
            },
        ],
    },
    {
        path: '/register',
        element: <PublicLayout />,
        children: [
            {
                index: true,
                element: <Register />,
            },
        ],
    },
])

export default router
