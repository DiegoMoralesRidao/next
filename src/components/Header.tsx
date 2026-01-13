import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
    return (
        <div className="flex flex-col">
            {/* Top Header Section */}
            <header className="bg-white/95 backdrop-blur-sm shadow-sm pt-4 pb-2 relative z-20">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    {/* Logo and Title */}
                    <Link href="/" className="flex items-center gap-4 group">
                        <div className="relative h-16 w-16 md:h-20 md:w-20 transition-transform group-hover:scale-105">
                            <Image src="/logo.png" alt="Logo IES Cura Valera" fill className="object-contain" />
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-800 tracking-wide uppercase">
                                IES Cura Valera, Huércal-Overa
                            </h1>
                            <span className="text-blue-500 font-medium text-sm md:text-base">
                                Junta de Andalucía
                            </span>
                        </div>
                    </Link>

                    {/* Search Widget */}
                    <div className="hidden md:flex items-center text-gray-600 hover:text-blue-600 cursor-pointer">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span className="font-bold text-sm tracking-wider">SEARCH</span>
                    </div>
                </div>
            </header>

            {/* Navigation Bar - Floating Style */}
            <div className="bg-transparent -mt-0 relative z-10 w-full mb-8">
                <div className="container mx-auto px-4">
                    <nav className="bg-white rounded-xl shadow-lg border border-gray-100 py-3 px-1 mt-4 md:mt-6 overflow-x-auto">
                        <ul className="flex items-center justify-between min-w-max px-4 text-red-500 font-bold text-sm md:text-base">
                            <li>
                                <Link href="/" className="px-3 hover:text-red-700 transition-colors">Inicio</Link>
                            </li>
                            <li className="text-gray-300 font-light text-xl">+</li>
                            <li>
                                <Link href="/noticias" className="px-3 hover:text-red-700 transition-colors">Noticias</Link>
                            </li>
                            <li className="text-gray-300 font-light text-xl">+</li>
                            <li>
                                <Link href="/oferta-educativa" className="px-3 hover:text-red-700 transition-colors">Oferta Educativa</Link>
                            </li>
                            <li className="text-gray-300 font-light text-xl">+</li>
                            <li>
                                <Link href="/biblioteca-escolar" className="px-3 hover:text-red-700 transition-colors">Biblioteca Escolar</Link>
                            </li>
                            <li className="text-gray-300 font-light text-xl">+</li>
                            <li>
                                <Link href="/contacto" className="px-3 hover:text-red-700 transition-colors">Contacto</Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );
}
