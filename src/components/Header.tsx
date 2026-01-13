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
                    <nav className="bg-white rounded-xl shadow-lg border border-gray-100 py-0 mt-4 md:mt-6">
                        <ul className="flex flex-wrap items-center justify-between px-6 text-red-600 font-bold text-sm md:text-base">
                            {/* INICIO */}
                            <li className="group relative py-4">
                                <Link href="/" className="px-2 hover:text-red-800 transition-colors flex items-center gap-1">
                                    Inicio
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </Link>
                                <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-b-lg border-t-2 border-red-500 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                    <ul className="py-2 text-gray-700 font-normal text-sm">
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">Plan de Centro</Link></li>
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">Plan Actuación Digital</Link></li>
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50">Otros documentos</Link></li>
                                    </ul>
                                </div>
                            </li>
                            <li className="text-gray-300 font-light text-xl select-none">+</li>

                            {/* NOTICIAS */}
                            <li className="group relative py-4">
                                <Link href="/noticias" className="px-2 hover:text-red-800 transition-colors flex items-center gap-1">
                                    Noticias
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </Link>
                                <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-b-lg border-t-2 border-red-500 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                    <ul className="py-2 text-gray-700 font-normal text-sm">
                                        <li><Link href="/noticias" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">Todas las noticias</Link></li>
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">Jefatura de Estudios</Link></li>
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">Plan de Igualdad</Link></li>
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50">Trofeo Director</Link></li>
                                    </ul>
                                </div>
                            </li>
                            <li className="text-gray-300 font-light text-xl select-none">+</li>

                            {/* OFERTA EDUCATIVA */}
                            <li className="group relative py-4">
                                <Link href="/oferta-educativa" className="px-2 hover:text-red-800 transition-colors flex items-center gap-1">
                                    Oferta Educativa
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </Link>
                                <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-b-lg border-t-2 border-red-500 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                    <ul className="py-2 text-gray-700 font-normal text-sm">
                                        <li className="group/sub relative">
                                            <Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                                                Departamentos
                                                <svg className="w-3 h-3 -rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                            </Link>
                                            {/* Submenu Departamentos */}
                                            <div className="absolute top-0 left-full w-56 bg-white shadow-xl rounded-r-lg border-t-2 border-red-500 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all">
                                                <ul className="py-2">
                                                    <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">Artes</Link></li>
                                                    <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">Informática</Link></li>
                                                    <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">Inglés</Link></li>
                                                    <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">Matemáticas</Link></li>
                                                    <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50">Música</Link></li>
                                                </ul>
                                            </div>
                                        </li>
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">BTOPA</Link></li>
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50">ESPA</Link></li>
                                    </ul>
                                </div>
                            </li>
                            <li className="text-gray-300 font-light text-xl select-none">+</li>

                            {/* BIBLIOTECA ESCOLAR */}
                            <li className="group relative py-4">
                                <Link href="/biblioteca-escolar" className="px-2 hover:text-red-800 transition-colors flex items-center gap-1">
                                    Biblioteca Escolar
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </Link>
                                <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-b-lg border-t-2 border-red-500 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                    <ul className="py-2 text-gray-700 font-normal text-sm">
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50 border-b border-gray-100">BiblioWeb</Link></li>
                                        <li><Link href="#" className="block px-4 py-2 hover:bg-gray-50">Blog</Link></li>
                                    </ul>
                                </div>
                            </li>
                            <li className="text-gray-300 font-light text-xl select-none">+</li>

                            {/* CONTACTO */}
                            <li className="py-4">
                                <Link href="/contacto" className="px-2 hover:text-red-800 transition-colors">Contacto</Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );
}
