"use client"

import {useRouter, useSearchParams} from "next/navigation"
import {useState} from "react"
import Container from "@/components/layout/Container"
import {verifyOTP} from "@/features/auth/api"
import {useAuthStore} from "@/store/auth.store"

export default function VerifyOTPPage() {
    const params = useSearchParams()
    const router = useRouter()

    const phone = params.get("phone") || ""

    const setAuth = useAuthStore((s) => s.setAuth)

    const [code, setCode] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleVerify = async () => {
        try {
            setLoading(true)
            setError("")
            const data = await verifyOTP(phone, code)

            setAuth(data.user, data.access, data.refresh)
            router.push("/")
        } catch (e: any) {
            setError(e?.response?.data?.detail || "Invalid OTP")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container>
            <h1 className="text-2xl font-bold mb-2">Verify OTP</h1>
            <p className="text-gray-500 mb-6">Sent to {phone}</p>

            <input
                className="w-full border rounded-lg px-4 py-3 mb-4 tracking-widest text-center text-xl"
                placeholder="123456"
                value={code}
                onChange={(e) => setCode(e.target.value)}
            />

            {error && <p className="text-red-500 mb-3 text-sm">{error}</p>}

            <button
                disabled={loading}
                onClick={handleVerify}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
                {loading ? "Verifying..." : "Verify & Login"}
            </button>
        </Container>
    )
}
