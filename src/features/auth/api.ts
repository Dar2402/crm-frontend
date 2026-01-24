import {api} from "@/lib/api"

export const sendOTP = async (phone: string) => {
    const res = await api.post("/api/auth/send-otp/", {phone})
    return res.data
}

export const verifyOTP = async (phone: string, code: string) => {
    const res = await api.post("/api/auth/verify-otp/", {phone, code})
    return res.data
}


export const refreshToken = async (refresh: string) => {
    const res = await api.post("/api/auth/token/refresh/", {refresh})
    return res.data
}
