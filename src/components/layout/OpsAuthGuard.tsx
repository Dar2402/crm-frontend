"use client"

import {useEffect} from "react"
import {useRouter} from "next/navigation"
import {useOpsAuthStore} from "@/store/ops.auth.store"

export default function OpsAuthGuard({children}: { children: React.ReactNode }) {
    const token = useOpsAuthStore((s) => s.accessToken)
    const router = useRouter()

    useEffect(() => {
        if (!token) router.push("/ops/login")
    }, [token])

    if (!token) return null

    return <>{children}</>
}
