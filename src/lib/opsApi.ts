import axios from "axios"
import {useOpsAuthStore} from "@/store/ops.auth.store"

export const opsApi = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
})

opsApi.interceptors.request.use((config) => {
    const token = useOpsAuthStore.getState().accessToken
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})
