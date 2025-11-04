import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import {getCurrentUser, login, registerUser} from '../api/auth/auth'

export function useLogin() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (creds) => login(creds),
        onSuccess: (data) => {
            localStorage.setItem('accessToken', data.data.token)
            queryClient.invalidateQueries({queryKey: ['user']})
        },
        onError: (error) => {
            console.log(error)
        },
    })
}

export function useRegister() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (creds) => registerUser(creds),
        onSuccess: (data) => {
            localStorage.setItem('accessToken', data.data.token)
            queryClient.invalidateQueries({queryKey: ['user']})
        },
        onError: (error) => {
            console.log(error)
        },
    })
}

export function useUser() {
    return useQuery({
        queryKey: ['user'],
        queryFn: getCurrentUser,
        retry: false,
    })
}

export function useGetCurrentRole() {
    const {data: user} = useUser()
    return user?.roles?.[0]
}

export function useHasAnyRole(roles) {
    
    const {data: user} = useUser()
    return roles.includes(user?.data?.roles?.[0] || '');
}

export function redirectByRole(role) {
    if (!role) {
        return '/login'
    }
    if (role == 'admin') {
        return '/admin/dashboard'
    }
    if (role == 'student') {
        return '/student/dashboard'
    }
    if (role == 'instructor') {
        return '/instructor/dashboard'
    }
}
