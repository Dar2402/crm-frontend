"use client"

import {useEffect, useState} from "react"
import {useParams} from "next/navigation"
import PageContainer from "@/components/layout/PageContainer"
import {
    deployBooking,
    fetchApplicationStages,
    fetchBookingTimeline,
    moveBookingStage,
    rejectBooking,
} from "@/features/ops/api"

export default function OpsBookingDetailPage() {
    const {id} = useParams()
    const bookingId = Number(id)

    const [timeline, setTimeline] = useState<any[]>([])
    const [stages, setStages] = useState<any[]>([])
    const [selectedStage, setSelectedStage] = useState<number | null>(null)
    const [loading, setLoading] = useState(true)
    const [actionLoading, setActionLoading] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        Promise.all([
            fetchBookingTimeline(bookingId),
            fetchApplicationStages(),
        ])
            .then(([timelineData, stagesData]) => {
                setTimeline(timelineData)
                setStages(stagesData)
            })
            .finally(() => setLoading(false))
    }, [bookingId])

    const handleMoveStage = async () => {
        if (!selectedStage) return

        try {
            setActionLoading(true)
            setError("")
            await moveBookingStage(bookingId, selectedStage)
            const updated = await fetchBookingTimeline(bookingId)
            setTimeline(updated)
            setSelectedStage(null)
        } catch {
            setError("Failed to move stage")
        } finally {
            setActionLoading(false)
        }
    }

    if (loading) {
        return <PageContainer>Loading booking...</PageContainer>
    }

    return (
        <PageContainer>
            <h1 className="text-2xl font-bold mb-6">Booking Workflow</h1>

            {/* Timeline */}
            <ol className="border-l pl-6 space-y-4 mb-8">
                {timeline.map((t, i) => (
                    <li key={i} className="relative">
                        <span className="absolute -left-3 top-1 w-3 h-3 bg-black rounded-full"/>
                        <p className="font-semibold">{t.stage.name}</p>
                        <p className="text-sm text-gray-500">
                            {new Date(t.updated_at).toLocaleString()}
                        </p>
                        {t.remarks && (
                            <p className="text-sm text-gray-600">{t.remarks}</p>
                        )}
                    </li>
                ))}
            </ol>

            {/* Stage movement */}
            <div className="border p-4 rounded bg-white mb-6">
                <h2 className="font-semibold mb-3">Move Stage</h2>

                <div className="flex gap-3 items-center">
                    <select
                        className="border px-3 py-2 rounded"
                        value={selectedStage ?? ""}
                        onChange={(e) => setSelectedStage(Number(e.target.value))}
                    >
                        <option value="">Select stage</option>
                        {stages.map((s) => (
                            <option key={s.id} value={s.id}>
                                {s.name}
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={handleMoveStage}
                        disabled={!selectedStage || actionLoading}
                        className="px-4 py-2 bg-black text-white rounded
                                   disabled:opacity-50"
                    >
                        {actionLoading ? "Updating..." : "Move"}
                    </button>
                </div>

                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>

            {/* Final actions */}
            <div className="flex gap-3">
                <button
                    onClick={() => rejectBooking(bookingId)}
                    className="px-4 py-2 bg-red-600 text-white rounded"
                >
                    Reject
                </button>

                <button
                    onClick={() => deployBooking(bookingId)}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                >
                    Deploy
                </button>
            </div>
        </PageContainer>
    )
}
