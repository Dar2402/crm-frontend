export default function Footer() {
    return (
        <footer className="bg-white border-t mt-10">
            <div
                className="max-w-7xl mx-auto px-4 py-6 text-sm text-gray-500 flex flex-col sm:flex-row justify-between gap-2">
                <p>© {new Date().getFullYear()} CRM Portal. All rights reserved.</p>

                <div className="flex gap-4">
                    <a className="hover:text-black cursor-pointer">Privacy</a>
                    <a className="hover:text-black cursor-pointer">Terms</a>
                    <a className="hover:text-black cursor-pointer">Support</a>
                </div>
            </div>
        </footer>
    )
}
