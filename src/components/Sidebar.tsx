import Image from 'next/image';

export default function Sidebar() {
    return (
        <aside className="space-y-8">
            {/* Biblioweb Widget */}
            <div className="bg-white p-4 rounded-lg">
                <h3 className="font-serif font-bold text-gray-800 mb-2 uppercase tracking-wide text-sm border-b pb-1">Biblioteca Web</h3>
                <div className="relative h-16 w-full cursor-pointer hover:opacity-90 transition-opacity">
                    {/* Placeholder for Biblioweb Logo */}
                    <div className="absolute inset-0 flex items-center gap-2">
                        <div className="h-10 w-10 bg-green-700 rounded shadow-sm"></div>
                        <span className="text-2xl font-bold text-gray-700 leading-none">biblioweb <span className="block text-sm text-gray-500 font-normal">séneca</span></span>
                    </div>
                </div>
            </div>

            {/* Blog y Diario Widget */}
            <div className="bg-gray-100 p-2 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
                <div className="h-24 w-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded flex items-center justify-center text-white font-bold text-xl relative overflow-hidden">
                    <span className="relative z-10 text-shadow p-2 text-center">Blog y diario<br /><span className="text-sm">BIBLIOTECA</span></span>
                </div>
            </div>

            {/* Social Icons Widget */}
            <div className="flex gap-3 justify-center">
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-md">
                    <span className="font-bold">f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-md">
                    <span className="font-bold text-xs">YT</span>
                </a>
                <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-md">
                    <span className="font-bold text-xs">IG</span>
                </a>
            </div>

            {/* iPasen Widget */}
            <div className="mt-4 rounded-xl overflow-hidden shadow-md cursor-pointer hover:shadow-xl transition-shadow group">
                <div className="bg-green-700 h-32 flex flex-col items-center justify-center text-white relative">
                    <h3 className="text-3xl font-bold mb-1">iPasen</h3>
                    <div className="flex gap-2">
                        <span className="text-2xl">🤖</span>
                        <span className="text-2xl">🍎</span>
                    </div>

                    {/* Mock phone visual */}
                    <div className="absolute -right-4 -bottom-12 w-24 h-40 bg-gray-900 rounded-lg transform -rotate-12 border-2 border-gray-600"></div>
                </div>
            </div>

            {/* Additional Links (Keep some existing ones if useful) */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Enlaces Directos</h3>
                <ul className="space-y-3">
                    <li>
                        <a href="#" className="flex items-center text-gray-600 hover:text-blue-600 text-sm">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-3"></span>
                            Matrículate en FP
                        </a>
                    </li>
                    <li>
                        <a href="#" className="flex items-center text-gray-600 hover:text-blue-600 text-sm">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-3"></span>
                            Secretaría Virtual
                        </a>
                    </li>
                </ul>
            </div>
        </aside>
    );
}
