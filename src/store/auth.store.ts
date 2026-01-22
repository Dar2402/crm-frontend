import { create } from "zustand"

type User = {
    id: number
    phone: string
    first_name: string
    last_name: string
}

type AuthState = {
    user: User | null
    accessToken: string | null
    setAuth: (user: User, token: string) => void
    logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    accessToken: null,

    setAuth: (user, token) => {
        localStorage.setItem("access_token", token)
        set({ user, accessToken: token })
    },

    logout: () => {
        localStorage.removeItem("access_token")
        set({ user: null, accessToken: null })
    },
}))
