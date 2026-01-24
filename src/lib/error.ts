export function mapApiError(error: any): string {
    const detail = error?.response?.data?.detail

    if (!detail) return "Something went wrong. Please try again."

    if (detail.includes("no longer available"))
        return "Someone else has already booked this candidate."

    if (detail.includes("already booked"))
        return "This candidate is already booked."

    return detail
}
