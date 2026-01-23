import {create} from "zustand"
import {persist} from "zustand/middleware"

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

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            accessToken: null,

            setAuth: (user, token) => {
                set({user, accessToken: token})
            },

            logout: () => {
                set({user: null, accessToken: null})
            },
        }),
        {
            name: "auth-storage",
        }
    )
)
