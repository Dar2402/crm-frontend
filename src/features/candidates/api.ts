import {api} from "@/lib/api"

export type CandidateListItem = {
    id: number
    full_name: string
    applied_for: string
    price_sar: number
    photo?: string | null
    status?: string
}

export type CandidateDetail = {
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
    status: "available" | "booked" | "deployed"
}

export const fetchCandidates = async (): Promise<CandidateListItem[]> => {
    const res = await api.get("/api/candidates/")
    return res.data
}

export const fetchCandidateById = async (
    id: string | number
): Promise<CandidateDetail> => {
    const res = await api.get(`/api/candidates/${id}/`)
    return res.data
}
