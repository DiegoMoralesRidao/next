import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
    return (
        <header className="bg-white shadow p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="flex items-center gap-3">
                    <div className="relative h-10 w-10">
                        <Image src="/logo.png" alt="Logo IES Cura Valera" fill className="object-contain" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-blue-800 leading-tight">IES CURA VALERA</span>
                        <span className="text-xs text-gray-500 hidden md:block uppercase tracking-wider">Huércal-Overa</span>
                    </div>
                </Link>

                <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-700">
                    <Link href="#" className="hover:text-blue-600">INICIO</Link>
                    <Link href="#" className="hover:text-blue-600">CENTRO</Link>
                    <Link href="#" className="hover:text-blue-600">DEPARTAMENTOS</Link>
                    <Link href="#" className="hover:text-blue-600">PLANES Y PROYECTOS</Link>
                    <Link href="#" className="hover:text-blue-600">CONTACTO</Link>
                </nav>

                {/* Mobile menu button placeholder */}
                <button className="md:hidden p-2 text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
