import {opsApi} from "@/lib/opsApi"

export const opsLogin = async (phone: string, password: string) => {
    const res = await opsApi.post("/api/ops/auth/login/", {phone, password})
    return res.data
}

export const fetchOpsBookings = async () => {
    const res = await opsApi.get("/api/ops/data/bookings/")
    return res.data
}

export const fetchBookingTimeline = async (id: number) => {
    const res = await opsApi.get(`/api/bookings/${id}/timeline/`)
    return res.data
}

export const moveBookingStage = async (
    bookingId: number,
    stageId: number,
    remarks?: string
) => {
    const res = await opsApi.post(
        `/api/ops/bookings/${bookingId}/move-stage/`,
        {stage_id: stageId, remarks}
    )
    return res.data
}

export const rejectBooking = async (bookingId: number) => {
    return opsApi.post(`/api/ops/bookings/${bookingId}/reject/`)
}

export const deployBooking = async (bookingId: number) => {
    return opsApi.post(`/api/ops/bookings/${bookingId}/deploy/`)
}

export const fetchFunnelAnalytics = async () => {
    const res = await opsApi.get("/api/ops/analytics/funnel/")
    return res.data
}


export const fetchApplicationStages = async () => {
    const res = await opsApi.get("/api/ops/stages/")
    return res.data
}


