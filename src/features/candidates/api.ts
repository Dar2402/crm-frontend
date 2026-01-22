import {api} from "@/lib/api"

export type CandidateListItem = {
    id: number
    full_name: string
    applied_for: string
    price_sar: number
    photo?: string | null
}

export const fetchCandidates = async (): Promise<CandidateListItem[]> => {
    const res = await api.get("/api/candidates/")
    return res.data
}
