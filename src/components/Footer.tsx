export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12 mt-12 border-t border-gray-800">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">

                {/* Column 1: IES Info */}
                <div className="md:col-span-1">
                    <h3 className="font-bold text-white text-lg mb-6 uppercase tracking-wider relative inline-block">
                        Encuéntranos en..
                        <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-red-500"></span>
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <strong className="block text-white mb-1">DIRECCIÓN POSTAL:</strong>
                            <p>Avda. Guillermo Reyna, 35</p>
                            <p>04600 HUÉRCAL-OVERA</p>
                            <p>Almería</p>
                        </div>
                        <div>
                            <strong className="block text-white mb-1">DIRECCIÓN ELECTRÓNICA:</strong>
                            <a href="mailto:04002714.edu@juntadeandalucia.es" className="hover:text-red-400 transition-colors">04002714.edu@juntadeandalucia.es</a>
                        </div>
                    </div>
                </div>

                {/* Column 2: Links */}
                <div className="md:col-span-1">
                    <h3 className="font-bold text-white text-lg mb-6 uppercase tracking-wider relative inline-block">
                        Enlaces de interés
                        <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-red-500"></span>
                    </h3>
                    <ul className="space-y-3">
                        <li><a href="#" className="hover:text-white hover:pl-2 transition-all flex items-center"><span className="text-red-500 mr-2">›</span> Web 50 aniversario</a></li>
                        <li><a href="#" className="hover:text-white hover:pl-2 transition-all flex items-center"><span className="text-red-500 mr-2">›</span> Web antigua</a></li>
                        <li><a href="#" className="hover:text-white hover:pl-2 transition-all flex items-center"><span className="text-red-500 mr-2">›</span> Consejería de Educación</a></li>
                        <li><a href="#" className="hover:text-white hover:pl-2 transition-all flex items-center"><span className="text-red-500 mr-2">›</span> Séneca</a></li>
                        <li><a href="#" className="hover:text-white hover:pl-2 transition-all flex items-center"><span className="text-red-500 mr-2">›</span> Pasen</a></li>
                    </ul>
                </div>

                {/* Column 3: Calendar/Other (Placeholder for now based on 'Calendario' header seen) */}
                <div className="md:col-span-1">
                    <h3 className="font-bold text-white text-lg mb-6 uppercase tracking-wider relative inline-block">
                        Calendario
                        <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-red-500"></span>
                    </h3>
                    <div className="bg-gray-800 p-4 rounded text-center">
                        <p className="text-lg font-bold text-white mb-2">Enero 2026</p>
                        {/* Simple Calendar visual */}
                        <div className="grid grid-cols-7 gap-1 text-xs text-gray-400">
                            <span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span>
                            <span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                            <span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span>
                        </div>
                    </div>
                </div>

                {/* Column 4: Branding */}
                <div className="md:col-span-1">
                    <h3 className="font-bold text-white text-lg mb-6 uppercase tracking-wider relative inline-block">
                        Sobre nosotros
                        <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-red-500"></span>
                    </h3>
                    <p className="mb-4">
                        Centro público de enseñanza de la Junta de Andalucía.
                    </p>
                    <div className="text-2xl font-serif font-bold text-white">IES CURA VALERA</div>
                </div>

            </div>

            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <p>&copy; {new Date().getFullYear()} IES Cura Valera. Todos los derechos reservados.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white">Aviso Legal</a>
                    <a href="#" className="hover:text-white">Política de Privacidad</a>
                </div>
            </div>
        </footer>
    );
}
