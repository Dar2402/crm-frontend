"use client"

import Link from "next/link"
import {useAuthStore} from "@/store/auth.store"
import {useRouter} from "next/navigation"

export default function Navbar() {
    const router = useRouter()
    const {user, accessToken, logout} = useAuthStore()

    const handleLogout = () => {
        logout()
        router.push("/login")
    }

    return (
        <header className="bg-white border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-xl font-bold tracking-tight">
                    CRM Portal
                </Link>

                {/* Menu */}
                <nav className="flex items-center gap-6 text-sm font-medium">
                    <Link href="/" className="hover:text-blue-600">
                        Candidates
                    </Link>

                    {accessToken && (
                        <Link href="/bookings" className="hover:text-blue-600">
                            My Bookings
                        </Link>
                    )}

                    {!accessToken ? (
                        <Link
                            href="/login"
                            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                        >
                            Login
                        </Link>
                    ) : (
                        <div className="flex items-center gap-4">
              <span className="text-gray-500 hidden sm:block">
                {user?.first_name || user?.phone}
              </span>

                            <button
                                onClick={handleLogout}
                                className="border px-4 py-2 rounded-lg hover:bg-gray-100"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    )
}
