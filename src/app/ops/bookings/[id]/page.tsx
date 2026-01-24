"use client"

import {useEffect, useState} from "react"
import {useParams} from "next/navigation"
import {deployBooking, fetchBookingTimeline, rejectBooking,} from "@/features/ops/api"
import PageContainer from "@/components/layout/PageContainer"

export default function OpsBookingDetailPage() {
    const {id} = useParams()
    const [timeline, setTimeline] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchBookingTimeline(Number(id))
            .then(setTimeline)
            .finally(() => setLoading(false))
    }, [id])

    return (
        <PageContainer>
            <h1 className="text-2xl font-bold mb-4">Booking Workflow</h1>

            {loading && <p>Loading...</p>}

            <ul className="space-y-3 mb-6">
                {timeline.map((t, i) => (
                    <li key={i} className="border p-3 rounded">
                        <p className="font-semibold">{t.stage.name}</p>
                        <p className="text-sm text-gray-500">
                            {new Date(t.updated_at).toLocaleString()}
                        </p>
                        {t.remarks && (
                            <p className="text-sm">{t.remarks}</p>
                        )}
                    </li>
                ))}
            </ul>

            <div className="flex gap-3">
                <button
                    onClick={() => rejectBooking(Number(id))}
                    className="px-4 py-2 bg-red-600 text-white rounded"
                >
                    Reject
                </button>

                <button
                    onClick={() => deployBooking(Number(id))}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                >
                    Deploy
                </button>
            </div>
        </PageContainer>
    )
}
