"use client"

import {useEffect, useState} from "react"
import {useRouter} from "next/navigation"
import {useOpsAuthStore} from "@/store/ops.auth.store"

export default function OpsAuthGuard({children}: { children: React.ReactNode }) {
    const router = useRouter()
    const [ready, setReady] = useState(false)

    const accessToken = useOpsAuthStore((s) => s.accessToken)

    useEffect(() => {
        // 🔑 Explicitly rehydrate persisted state
        // @ts-ignore
        useOpsAuthStore.persist.rehydrate().then(() => {
            setReady(true)
        })
    }, [])

    useEffect(() => {
        if (ready && !accessToken) {
            router.push("/ops/login")
        }
    }, [ready, accessToken])

    if (!ready) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-500">
                Loading ops session…
            </div>
        )
    }

    if (!accessToken) return null

    return <>{children}</>
}
