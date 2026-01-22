import {api} from "@/lib/api"

export const createBooking = async (candidateId: number) => {
    const res = await api.post("/api/bookings/", {
        candidate_id: candidateId,
    })
    return res.data
}

export const fetchMyBookings = async () => {
    const res = await api.get("/api/bookings/my/")
    return res.data
}

export const fetchBookingTimeline = async (bookingId: number) => {
    const res = await api.get(`/api/bookings/${bookingId}/timeline/`)
    return res.data
}
