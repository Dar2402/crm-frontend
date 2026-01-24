import Link from "next/link"
import {CandidateListItem} from "@/features/candidates/api"

export default function CandidateCard({
                                          candidate,
                                      }: {
    candidate: CandidateListItem
}) {
    return (
        <div className="border rounded-xl overflow-hidden hover:shadow-lg transition bg-white">
            {candidate.photo && (
                <img
                    src={candidate.photo}
                    alt={candidate.full_name}
                    className="h-48 w-full object-cover"
                />
            )}

            <div className="p-4">
                <h2 className="font-semibold text-lg">{candidate.full_name}</h2>
                <p className="text-sm text-gray-500">{candidate.applied_for}</p>

                <p className="mt-2 font-bold text-green-600">
                    ₹ {candidate.price_sar}
                </p>

                <Link
                    href={`/frontend/src/app/(client)/candidates/${candidate.id}`}
                    className="block text-center mt-4 w-full border border-black py-2 rounded-lg hover:bg-black hover:text-white transition"
                >
                    View Details
                </Link>
            </div>
        </div>
    )
}
