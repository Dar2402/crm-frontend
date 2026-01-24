"use client"

import {useAuthStore} from "@/store/auth.store"
import {useRouter} from "next/navigation"
import {useEffect, useState} from "react"

export default function AuthGuard({children}: { children: React.ReactNode }) {
    const token = useAuthStore((s) => s.accessToken)
    const router = useRouter()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (mounted && !token) router.push("/login")
    }, [mounted, token])

    if (!mounted) return <div className="p-10">Checking auth...</div>

    return <>{children}</>
}
