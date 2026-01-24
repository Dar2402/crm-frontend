"use client"

import {useState} from "react"
import {useRouter} from "next/navigation"
import {opsLogin} from "@/features/ops/api"
import {useOpsAuthStore} from "@/store/ops.auth.store"
import Container from "@/components/layout/Container"

export default function OpsLoginPage() {
    const router = useRouter()
    const setAuth = useOpsAuthStore((s) => s.setAuth)

    const [phone, setPhone] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleLogin = async () => {
        try {
            setLoading(true)
            setError("")
            const data = await opsLogin(phone, password)
            setAuth(data.user, data.access, data.refresh)
            router.push("/ops/bookings")
        } catch {
            setError("Invalid credentials or not authorized")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container>
            <h1 className="text-2xl font-bold mb-4">Ops Login</h1>

            <input
                className="w-full border px-4 py-2 rounded mb-3"
                placeholder="+919876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />

            <input
                type="password"
                className="w-full border px-4 py-2 rounded mb-3"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-black text-white py-2 rounded"
            >
                {loading ? "Logging in..." : "Login"}
            </button>
        </Container>
    )
}
