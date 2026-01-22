"use client"

import {useEffect, useState} from "react"
import {useParams, useRouter} from "next/navigation"
import PageContainer from "@/components/layout/PageContainer"

type Candidate = {
    id: number
    full_name: string
    age: number
    nationality: string
    applied_for: string
    price_sar: number
    languages?: string

    photos?: { id: number; image: string }[]

    experiences?: {
        job_title: string
        country: string
        city?: string
        period_years: number
    }[]

    skills?: { skill_name: string }[]

    passport?: {
        passport_type: string
        place_of_issue: string
        passport_in_office: boolean
    }

    medical?: {
        is_medically_fit: boolean
        remarks?: string
    }
}

export default function CandidateDetailPage() {
    const params = useParams()
    const router = useRouter()
    const id = params.id

    const [data, setData] = useState<Candidate | null>(null)

    useEffect(() => {
        fetch(`http://127.0.0.1:8000/api/candidates/${id}/`)
            .then((res) => res.json())
            .then((res) => setData(res))
            .catch(console.error)
    }, [id])

    if (!data) return <div className="p-10">Loading...</div>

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
                    className="w-full md:w-auto px-8 py-3 bg-black text-white rounded-lg hover:opacity-90 transition"
                >
                    Book Candidate
                </button>
            </div>
        </PageContainer>
    )
}
