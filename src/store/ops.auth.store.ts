import {create} from "zustand"
import {persist} from "zustand/middleware"

type OpsUser = {
    id: number
    phone: string
    is_staff: boolean
    is_admin: boolean
}

type OpsAuthState = {
    user: OpsUser | null
    accessToken: string | null
    refreshToken: string | null
    setAuth: (user: OpsUser, access: string, refresh: string) => void
    logout: () => void
}

export const useOpsAuthStore = create<OpsAuthState>()(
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
        {name: "ops-auth-storage"}
    )
)
