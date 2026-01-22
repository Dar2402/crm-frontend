"use client"

import {useEffect, useState} from "react"
import PageContainer from "@/components/layout/PageContainer"
import {CandidateListItem, fetchCandidates} from "@/features/candidates/api"
import CandidateCard from "@/components/candidates/CandidateCard"

export default function Home() {
    const [data, setData] = useState<CandidateListItem[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        fetchCandidates()
            .then(setData)
            .catch(() => setError("Failed to load candidates"))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <PageContainer>Loading...</PageContainer>
    if (error) return <PageContainer>{error}</PageContainer>

    return (
        <PageContainer>
            <h1 className="text-3xl font-bold mb-8">Available Candidates</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((c) => (
                    <CandidateCard key={c.id} candidate={c}/>
                ))}
            </div>
        </PageContainer>
    )
}
