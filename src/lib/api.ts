import axios from "axios"
import {useAuthStore} from "@/store/auth.store"

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
    withCredentials: false,
})


api.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
        const token = useAuthStore.getState().accessToken
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
    }
    return config
})

