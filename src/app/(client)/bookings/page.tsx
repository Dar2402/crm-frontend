"use client"

import {useEffect, useState} from "react"
import AuthGuard from "@/components/layout/AuthGuard"
import PageContainer from "@/components/layout/PageContainer"
import {fetchMyBookings} from "@/features/bookings/api"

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
    return (
        <AuthGuard>
            <BookingsInner/>
        </AuthGuard>
    )
}

function BookingsInner() {
    const [data, setData] = useState<Booking[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchMyBookings()
            .then(setData)
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="p-10">Loading...</div>

    return (
        <PageContainer>
            <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

            {data.length === 0 && (
                <p className="text-gray-500">
                    You have not booked any candidates yet.
                </p>
            )}

            <div className="space-y-4">
                {data.map((b) => (
                    <div
                        key={b.id}
                        className="border rounded-lg p-4 bg-white flex flex-col sm:flex-row
                               sm:items-center sm:justify-between gap-4"
                    >
                        <div>
                            <p className="font-semibold">{b.candidate_name}</p>

                            <p className="text-sm text-gray-500">
                                Stage: {b.current_stage?.name ?? "—"}
                            </p>

                            <p className="text-sm text-gray-500">
                                Booked on {new Date(b.created_at).toLocaleDateString()}
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-medium
                                ${
                                b.status === "active"
                                    ? "bg-blue-100 text-blue-700"
                                    : b.status === "completed"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                            }`}
                        >
                            {b.status.toUpperCase()}
                        </span>

                            <a
                                href={`/bookings/${b.id}`}
                                className="text-sm underline hover:text-blue-600"
                            >
                                View Timeline
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </PageContainer>
    )

}
