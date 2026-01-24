"use client"

import {useEffect, useState} from "react"
import {fetchOpsBookings} from "@/features/ops/api"
import PageContainer from "@/components/layout/PageContainer"
import Link from "next/link";

export default function OpsBookingsPage() {
    const [data, setData] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchOpsBookings()
            .then(setData)
            .finally(() => setLoading(false))
    }, [])

    return (
        <PageContainer>
            <h1 className="text-3xl font-bold mb-6">All Bookings</h1>

            {loading && <p>Loading...</p>}

            <div className="space-y-4">
                {data.map((b) => (
                    <div
                        key={b.id}
                        className="border p-4 rounded bg-white flex justify-between"
                    >
                        <div>
                            <p className="font-semibold">{b.candidate}</p>
                            <p className="text-sm text-gray-500">
                                User: {b.user}
                            </p>
                            <p className="text-sm text-gray-500">
                                Stage: {b.stage}
                            </p>
                        </div>


                        <Link
                            href={`/ops/bookings/${b.id}`}
                            className="underline text-sm"
                        >
                            Manage
                        </Link>
                    </div>
                ))}
            </div>
        </PageContainer>
    )
}
