import {create} from "zustand"
import {CandidateDetail, CandidateListItem, fetchCandidateById, fetchCandidates,} from "@/features/candidates/api"

type CandidateState = {
    list: CandidateListItem[]
    details: Record<number, CandidateDetail>

    loading: boolean
    error: string | null

    loadCandidates: () => Promise<void>
    loadCandidateById: (id: number) => Promise<CandidateDetail>
    removeCandidateFromList: (id: number) => void
}

export const useCandidatesStore = create<CandidateState>((set, get) => ({
    list: [],
    details: {},

    loading: false,
    error: null,

    loadCandidates: async (force = false) => {
        const existing = get().list
        if (existing.length && !force) return

        try {
            set({loading: true, error: null})
            const data = await fetchCandidates()

            const availableOnly = data.filter(
                (c) => c.status === "available"
            )

            set({list: availableOnly})
        } catch (e) {
            set({error: "Failed to load candidates"})
        } finally {
            set({loading: false})
        }
    },

    removeCandidateFromList: (id) => {
        set((state) => ({
            list: state.list.filter((c) => c.id !== id),
        }))
    },

    loadCandidateById: async (id: number) => {
        const cached = get().details[id]
        if (cached) return cached

        try {
            set({loading: true})
            const data = await fetchCandidateById(id)
            set((state) => ({
                details: {...state.details, [id]: data},
            }))
            return data
        } finally {
            set({loading: false})
        }
    },
}))

