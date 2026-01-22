export default function Container({
                                      children,
                                  }: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
                {children}
            </div>
        </div>
    )
}
