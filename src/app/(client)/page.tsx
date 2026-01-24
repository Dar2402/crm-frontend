"use client"

import {useEffect} from "react"
import PageContainer from "@/components/layout/PageContainer"
import CandidateCard from "@/components/candidates/CandidateCard"
import {useCandidatesStore} from "@/store/candidates.store"

export default function Home() {
    const {list, loading, error, loadCandidates} = useCandidatesStore()

    useEffect(() => {
        loadCandidates(true)

        const onFocus = () => loadCandidates(true)
        window.addEventListener("focus", onFocus)

        return () => window.removeEventListener("focus", onFocus)
    }, [])

    if (loading) return <PageContainer>Loading...</PageContainer>
    if (error) return <PageContainer>{error}</PageContainer>

    return (
        <PageContainer>
            <h1 className="text-3xl font-bold mb-8">Available Candidates</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {list.map((c) => (
                    <CandidateCard key={c.id} candidate={c}/>
                ))}
            </div>
        </PageContainer>
    )
}
