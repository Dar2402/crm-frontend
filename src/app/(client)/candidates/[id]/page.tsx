"use client"

import {useEffect, useState} from "react"
import {useParams, useRouter} from "next/navigation"
import PageContainer from "@/components/layout/PageContainer"
import {useCandidatesStore} from "@/store/candidates.store"
import {CandidateDetail} from "@/features/candidates/api"
import {createBooking} from "@/features/bookings/api"
import {useAuthStore} from "@/store/auth.store"
import {mapApiError} from "@/lib/error";

export default function CandidateDetailPage() {
    const token = useAuthStore((s) => s.accessToken)
    const [bookingLoading, setBookingLoading] = useState(false)
    const [bookingError, setBookingError] = useState("")
    const params = useParams()
    const router = useRouter()
    const id = Number(params.id)
    const removeCandidate = useCandidatesStore((s) => s.removeCandidateFromList)

    const loadCandidateById = useCandidatesStore((s) => s.loadCandidateById)

    const [data, setData] = useState<CandidateDetail | null>(null)

    useEffect(() => {
        loadCandidateById(id).then(setData)
    }, [id])

    const handleBooking = async () => {
        if (!token) {
            router.push("/login")
            return
        }

        try {
            setBookingLoading(true)
            setBookingError("")
            await createBooking(data.id)
            router.push("/bookings")
        } catch (e: any) {
            setBookingError(mapApiError(e))
        } finally {
            setBookingLoading(false)
        }
    }

    if (!data) {
        return <PageContainer>Loading...</PageContainer>
    }

    const isAvailable = data.status === "available"

    return (
        <PageContainer>
            <button onClick={() => router.back()} className="mb-6 text-sm underline">
                ← Back
            </button>

            {/* Photos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {data.photos?.length ? (
                    data.photos.map((p) => (
                        <img
                            key={p.id}
                            src={p.image}
                            className="rounded-lg object-cover h-56 w-full"
                            alt=""
                        />
                    ))
                ) : (
                    <div className="col-span-3 text-gray-400 text-sm">
                        No photos available
                    </div>
                )}
            </div>

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                <div>
                    <h1 className="text-3xl font-bold">{data.full_name}</h1>
                    <p className="text-gray-500">
                        {data.applied_for} • {data.nationality} • {data.age} yrs
                    </p>
                </div>

                <div className="text-xl font-bold text-green-600">
                    ₹ {data.price_sar}
                </div>
            </div>

            {/* Info Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Experience */}
                <div>
                    <h2 className="font-semibold mb-3">Experience</h2>
                    {data.experiences?.length ? (
                        data.experiences.map((e, i) => (
                            <div key={i} className="border-b py-2 text-sm">
                                {e.job_title} — {e.country} ({e.period_years} yrs)
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-gray-400">No experience listed</p>
                    )}
                </div>

                {/* Skills */}
                <div>
                    <h2 className="font-semibold mb-3">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills?.length ? (
                            data.skills.map((s, i) => (
                                <span
                                    key={i}
                                    className="px-3 py-1 bg-gray-200 rounded-full text-sm"
                                >
                  {s.skill_name}
                </span>
                            ))
                        ) : (
                            <p className="text-sm text-gray-400">No skills added</p>
                        )}
                    </div>
                </div>

                {/* Passport */}
                <div>
                    <h2 className="font-semibold mb-3">Passport</h2>
                    {data.passport ? (
                        <>
                            <p className="text-sm">Type: {data.passport.passport_type}</p>
                            <p className="text-sm">
                                Issue: {data.passport.place_of_issue}
                            </p>
                            <p className="text-sm">
                                In Office: {data.passport.passport_in_office ? "Yes" : "No"}
                            </p>
                        </>
                    ) : (
                        <p className="text-sm text-gray-400">No passport info</p>
                    )}
                </div>

                {/* Medical */}
                <div>
                    <h2 className="font-semibold mb-3">Medical</h2>
                    {data.medical ? (
                        <>
                            <p className="text-sm">
                                Status: {data.medical.is_medically_fit ? "Fit" : "Not Fit"}
                            </p>
                            {data.medical.remarks && (
                                <p className="text-sm text-gray-500">
                                    {data.medical.remarks}
                                </p>
                            )}
                        </>
                    ) : (
                        <p className="text-sm text-gray-400">No medical record</p>
                    )}
                </div>
            </div>

            {/* CTA */}
            <div className="mt-10">
                <button
                    onClick={handleBooking}
                    disabled={bookingLoading || !isAvailable}
                    className="w-full md:w-auto px-8 py-3 bg-black text-white rounded-lg
                   hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {!isAvailable
                        ? "Not Available"
                        : bookingLoading
                            ? "Booking..."
                            : "Book Candidate"}
                </button>

                {!isAvailable && (
                    <p className="text-sm text-gray-500 mt-2">
                        This candidate is no longer available.
                    </p>
                )}

                {bookingError && (
                    <p className="text-red-500 mt-3 text-sm">{bookingError}</p>
                )}
            </div>

        </PageContainer>
    )
}
