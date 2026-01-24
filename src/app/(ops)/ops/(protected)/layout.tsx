"use client"

import OpsAuthGuard from "@/components/layout/OpsAuthGuard"

export default function OpsProtectedLayout({
                                               children,
                                           }: {
    children: React.ReactNode
}) {
    return (
        <OpsAuthGuard>
            <div className="min-h-screen bg-gray-100">
                <header className="bg-white border-b px-6 py-4">
                    <h1 className="text-xl font-bold">Ops Dashboard</h1>
                </header>

                <main className="max-w-7xl mx-auto px-6 py-6">
                    {children}
                </main>
            </div>
        </OpsAuthGuard>
    )
}
