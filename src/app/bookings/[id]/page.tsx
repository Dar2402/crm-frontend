"use client"

import {useEffect, useState} from "react"
import {useParams} from "next/navigation"
import PageContainer from "@/components/layout/PageContainer"
import AuthGuard from "@/components/layout/AuthGuard"
import {fetchBookingTimeline} from "@/features/bookings/api"

type StageHistory = {
    stage: {
        id: number
        name: string
        order: number
    }
    updated_at: string
    remarks: string
}

export default function BookingTimelinePage() {
    const params = useParams()
    const id = params.id

    const [data, setData] = useState<StageHistory[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchBookingTimeline(Number(id))
            .then(setData)
            .finally(() => setLoading(false))
    }, [id])

    if (loading) {
        return (
            <AuthGuard>
                <PageContainer>
                    <p className="text-gray-500">Loading booking timeline...</p>
                </PageContainer>
            </AuthGuard>
        )
    }


    return (
        <AuthGuard>
            <PageContainer>
                <h1 className="text-2xl font-bold mb-6">Booking Timeline</h1>

                {data.length === 0 && (
                    <p className="text-gray-500">No stage updates yet.</p>
                )}

                <ol className="border-l pl-6 space-y-6">
                    {data.map((h, i) => (
                        <li key={i} className="relative">
                            <span className="absolute -left-3 top-1 w-3 h-3 bg-black rounded-full"/>

                            <p className="font-semibold">{h.stage.name}</p>
                            <p className="text-sm text-gray-500">
                                {new Date(h.updated_at).toLocaleString()}
                            </p>
                            {h.remarks && (
                                <p className="text-sm text-gray-600 mt-1">{h.remarks}</p>
                            )}
                        </li>
                    ))}
                </ol>
            </PageContainer>
        </AuthGuard>
    )
}
