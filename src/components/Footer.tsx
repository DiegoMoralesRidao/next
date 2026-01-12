export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-8 mt-12">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="font-bold text-lg mb-4">IES CURA VALERA</h3>
                    <p className="text-gray-400 text-sm">
                        Educación pública de calidad en Huércal-Overa.
                    </p>
                </div>

                <div>
                    <h3 className="font-bold text-lg mb-4">Enlaces de Interés</h3>
                    <ul className="text-sm text-gray-400 space-y-2">
                        <li><a href="#" className="hover:text-white">Junta de Andalucía</a></li>
                        <li><a href="#" className="hover:text-white">Consejería de Educación</a></li>
                        <li><a href="#" className="hover:text-white">Biblioteca Escolar</a></li>
                        <li><a href="#" className="hover:text-white">Plataforma Moodle</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-lg mb-4">Contacto</h3>
                    <p className="text-gray-400 text-sm">
                        C/ Profesor Tierno Galván, s/n<br />
                        04600 Huércal-Overa (Almería)<br />
                        Tel: 950 451 908
                    </p>
                </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
                &copy; {new Date().getFullYear()} IES Cura Valera. Todos los derechos reservados.
            </div>
        </footer>
    );
}
