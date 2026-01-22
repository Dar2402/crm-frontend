"use client"

import {useState} from "react"
import {sendOTP} from "@/features/auth/api"
import Container from "@/components/layout/Container"
import {useRouter} from "next/navigation"

export default function LoginPage() {
    const router = useRouter()

    const [phone, setPhone] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSendOTP = async () => {
        try {
            setLoading(true)
            setError("")
            await sendOTP(phone)
            router.push(`/verify-otp?phone=${encodeURIComponent(phone)}`)
        } catch (e: any) {
            setError(e?.response?.data?.detail || "Failed to send OTP")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container>
            <h1 className="text-2xl font-bold mb-2">Login</h1>
            <p className="text-gray-500 mb-6">Enter your WhatsApp number</p>

            <input
                className="w-full border rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring"
                placeholder="+919876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />

            {error && <p className="text-red-500 mb-3 text-sm">{error}</p>}

            <button
                disabled={loading}
                onClick={handleSendOTP}
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
                {loading ? "Sending..." : "Send OTP"}
            </button>
        </Container>
    )
}
