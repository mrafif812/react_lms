import { useNavigate } from 'react-router'
import { useHasAnyRole } from '../../hooks/authHooks'
import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { HomePageLayout } from '../../components/layout/home/HomePageLayout'
import { DashboardLayout } from '../../components/layout/dashboard/DashboardLayout'

export function RoleProtectedLayout({allowedRoles}) {
    const hasRole = useHasAnyRole(allowedRoles)
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const [isChecking, setIsChecking] = useState(true)

    useEffect(() => {
        setIsChecking(true)
        if (hasRole) {
            console.log(hasRole)
            const redirect = hasRole
            navigate(redirect)
        }
        setIsChecking(false)
    }, [hasRole, navigate, queryClient])

    if (isChecking) {
        return <div>Verify access</div>
    }

    if (!hasRole) {
        return (
            <div>
                <h2>Access Deined</h2>
                <button onClick={() => navigate('/login')}>Go to Login</button>
            </div>
        )
    }

    return (
        <>
            {/* <HomePageLayout /> */}
            <DashboardLayout />
        </>
    ) 
}
