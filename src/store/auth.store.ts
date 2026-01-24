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
    refreshToken: string | null
    setAuth: (user: User, access: string, refresh: string) => void
    logout: () => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            accessToken: null,
            refreshToken: null,

            setAuth: (user, access, refresh) => {
                set({user, accessToken: access, refreshToken: refresh})
            },

            logout: () => {
                set({user: null, accessToken: null, refreshToken: null})
            },
        }),
        {name: "auth-storage"}
    )
)

