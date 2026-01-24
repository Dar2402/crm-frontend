import axios from "axios"
import {useAuthStore} from "@/store/auth.store"

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
    withCredentials: false,
})

api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

let isRefreshing = false
let failedQueue: any[] = []

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach((prom) => {
        if (error) prom.reject(error)
        else prom.resolve(token)
    })
    failedQueue = []
}

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as any

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            const store = useAuthStore.getState()
            const refresh = store.refreshToken

            if (!refresh) {
                useAuthStore.getState().logout()
                window.location.href = "/login"
                return Promise.reject(error)
            }

            if (isRefreshing) {
                return new Promise(function (resolve, reject) {
                    failedQueue.push({resolve, reject})
                }).then((token) => {
                    originalRequest.headers.Authorization = `Bearer ${token}`
                    return api(originalRequest)
                })
            }

            isRefreshing = true

            try {
                const res = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/token/refresh/`,
                    {refresh}
                )

                const newAccess = res.data.access

                useAuthStore.setState({accessToken: newAccess})

                processQueue(null, newAccess)

                originalRequest.headers.Authorization = `Bearer ${newAccess}`
                return api(originalRequest)
            } catch (err) {
                processQueue(err, null)
                useAuthStore.getState().logout()
                window.location.href = "/login"
                return Promise.reject(err)
            } finally {
                isRefreshing = false
            }
        }

        return Promise.reject(error)
    }
)
