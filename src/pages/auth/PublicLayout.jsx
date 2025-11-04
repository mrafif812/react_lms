import {useEffect} from 'react'
import {useUser} from '../../hooks/authHooks'
import {Outlet, useNavigate} from 'react-router'

export function PublicLayout() {
    const {data: user, isPending} = useUser()
    const navigate = useNavigate()
    useEffect(() => {
        const accessToken = localStorage.getItem('accessToken')
        console.log('public access token');
        console.log(accessToken);
        if (accessToken) {
            navigate('/')
            return
        }

        if (!isPending && user) {
            // navigate('/')
        }
    }, [user, isPending, navigate])


    if (isPending) {
        return <div>Loading...</div>
    }

    return (
        <>
            <Outlet />
        </>
    )
}
