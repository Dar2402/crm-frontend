"use client"

import {useEffect, useState} from "react"
import AuthGuard from "@/components/layout/AuthGuard"
import PageContainer from "@/components/layout/PageContainer"
import {fetchMyBookings} from "@/features/bookings/api"
import Link from "next/link"

type Booking = {
    id: number
    candidate_name: string
    current_stage: {
        id: number
        name: string
        order: number
    } | null
    status: string
    created_at: string
}

export default function MyBookingsPage() {
    const [data, setData] = useState<Booking[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchMyBookings()
            .then(setData)
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="p-10">Loading...</div>

    return (
        <AuthGuard>
            <PageContainer>
                <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

                {data.length === 0 && (
                    <p className="text-gray-500">No bookings yet.</p>
                )}

                <div className="space-y-4">
                    {data.map((b) => (
                        <Link
                            key={b.id}
                            href={`/bookings/${b.id}`}
                            className="block border rounded-xl p-4 bg-white hover:shadow transition"
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <h2 className="font-semibold">{b.candidate_name}</h2>
                                    <p className="text-sm text-gray-500">
                                        Stage: {b.current_stage?.name || "N/A"}
                                    </p>
                                </div>

                                <span className="text-sm text-gray-400">
                  {new Date(b.created_at).toLocaleDateString()}
                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </PageContainer>
        </AuthGuard>
    )
}
