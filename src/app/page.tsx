import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";

// Real data based on iescuravalera.es analysis
const posts = [
  {
    id: 1,
    title: "Feliz Navidad",
    date: "24 diciembre, 2025",
    category: "Noticias",
    excerpt: "El IES Cura Valera les desea una Feliz Navidad y próspero año nuevo 2026. Esperamos que disfruten de estas fiestas con sus seres queridos."
  },
  {
    id: 10,
    title: "Poesía visual",
    date: "13 noviembre, 2025",
    category: "Cultura",
    excerpt: "La Biblioteca Pública Municipal “Gabriel Espinar” de Huércal-Overa acoge desde el 11 hasta el 28 de noviembre la exposición “Poesía Visual”, una muestra inspirada en la obra del artista catalán..."
  },
  {
    id: 11,
    title: "El IES Cura Valera participa en el X concurso INDALMAT",
    date: "11 noviembre, 2025",
    category: "Matemáticas",
    excerpt: "El pasado viernes 10 de Octubre, 15 alumnos y alumnas de 4°ESO y 1° Bachillerato del IES Cura Valera, acompañados de nuestra profesora Dª Rocío Sánchez Alcalde, participaron en el..."
  },
  {
    id: 2,
    title: "El IES Cura Valera con nuestros mayores",
    date: "22 diciembre, 2025",
    category: "Actividades",
    excerpt: "Alumnos del IES Cura Valera visitan la residencia de mayores para compartir momentos entrañables y felicitar las fiestas navideñas."
  },
  {
    id: 3,
    title: "Charlas de Sanidad en el IES Cura Valera",
    date: "17 diciembre, 2025",
    category: "Salud",
    excerpt: "Expertos sanitarios imparten charlas sobre hábitos saludables y prevención de enfermedades a nuestros alumnos de ESO y Bachillerato."
  },
  {
    id: 5,
    title: "FJ Marber en la XXX Feria del libro",
    date: "28 noviembre, 2025",
    category: "Cultura",
    excerpt: "El escritor FJ Marber visita nuestro stand en la XXX Feria del Libro de Huércal-Overa y firma ejemplares de sus obras."
  }
];

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">

      {/* Hero Visual Background */}
      <div className="relative h-[450px] w-full -mt-40 mb-12">
        {/* Background Color/Gradient matching the site's header feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-100 to-gray-50 z-0"></div>

        {/* Placeholder for School Image - simulating the banner */}
        <div className="w-full h-full relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-900/10"></div>
          {/* Simulated content just to give it weight */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <span className="text-9xl font-bold text-gray-400 uppercase tracking-tighter transform -rotate-12">IES CURA VALERA</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-24 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 uppercase border-b-4 border-red-500 pb-1">Últimas Noticias</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {posts.map(post => (
                <div key={post.id} className="bg-white rounded shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
                  {/* Card Header Color Stripe */}
                  <div className="h-1 w-full bg-red-500 group-hover:h-2 transition-all"></div>
                  <div className="p-6">
                    <PostCard
                      title={post.title}
                      date={post.date}
                      category={post.category}
                      excerpt={post.excerpt}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <button className="bg-white border-2 border-red-600 text-red-600 px-10 py-3 rounded hover:bg-red-600 hover:text-white transition-colors uppercase font-bold text-sm tracking-wider shadow-sm">
                Ver todas las entradas
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
