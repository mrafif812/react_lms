import {useEffect} from 'react'
import {redirectByRole, useUser} from '../../hooks/authHooks'
import {Outlet, useNavigate} from 'react-router'
import {useQueryClient} from '@tanstack/react-query'
import {Topbar} from '../../components/layout/Topbar'
import Footer from '../../components/layout/Footer'

export function ProtectedLayout() {
    const {data: user, error, isPending} = useUser()
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    
    useEffect(() => {
        const accessToken = localStorage.getItem('accessToken')

        if (!accessToken) {
            navigate('/login')
            return
        }

        if (error) {
            localStorage.removeItem('accessToken')
            queryClient.invalidateQueries({queryKey: ['user']})
            navigate('/login')
        }

        if (user && window.location.pathname === '/' && accessToken) {
            const role = user.data.roles[0]
            let redirect = redirectByRole(role)
            navigate(redirect)
        }
    }, [error, navigate, queryClient, user])


    if (isPending) {
        return <div>Loading...</div>
    }

    return (
        <div>

            <Topbar />
            <Outlet />
            <Footer />
        </div>
    )
}
