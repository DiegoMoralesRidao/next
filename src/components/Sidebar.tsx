export default function Sidebar() {
    return (
        <aside className="space-y-8">
            {/* Search Widget */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-4">Buscar</h3>
                <form className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Buscar..."
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </form>
            </div>

            {/* Categories/Links Widget */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-4 border-b pb-2">Destacados</h3>
                <ul className="space-y-3">
                    <li>
                        <a href="#" className="flex items-center text-gray-600 hover:text-blue-600">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            Matrículate en FP
                        </a>
                    </li>
                    <li>
                        <a href="#" className="flex items-center text-gray-600 hover:text-blue-600">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            Secretaría Virtual
                        </a>
                    </li>
                    <li>
                        <a href="#" className="flex items-center text-gray-600 hover:text-blue-600">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            Oferta Educativa
                        </a>
                    </li>
                    <li>
                        <a href="#" className="flex items-center text-gray-600 hover:text-blue-600">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                            Calendario Escolar
                        </a>
                    </li>
                </ul>
            </div>

            {/* Banner/Image Widget Placeholder */}
            <div className="bg-blue-50 p-6 rounded-lg text-center border border-blue-100">
                <h3 className="font-bold text-blue-800 mb-2">Jornada de Puertas Abiertas</h3>
                <p className="text-blue-600 text-sm mb-4">Ven a conocer nuestro centro el próximo 25 de Febrero.</p>
                <button className="text-xs bg-blue-600 text-white px-4 py-2 rounded uppercase font-bold hover:bg-blue-700">Más info</button>
            </div>
        </aside>
    );
}
