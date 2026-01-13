import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";
import Image from "next/image";

// Placeholder data based on scraping
const posts = [
  {
    id: 1,
    title: "Feliz Navidad",
    date: "24 diciembre, 2025",
    category: "Noticias",
    excerpt: "El IES Cura Valera les desea una Feliz Navidad y próspero año nuevo 2026. Esperamos que disfruten de estas fiestas con sus seres queridos."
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
    id: 4,
    title: "4D Día de la bandera",
    date: "16 diciembre, 2025",
    category: "Celebraciones",
    excerpt: "Celebración del Día de la Bandera de Andalucía con diversos actos conmemorativos en el centro."
  },
  {
    id: 5,
    title: "FJ Marber en la XXX Feria del libro",
    date: "28 noviembre, 2025",
    category: "Cultura",
    excerpt: "El escritor FJ Marber visita nuestro stand en la XXX Feria del Libro de Huércal-Overa y firma ejemplares de sus obras."
  },
  {
    id: 6,
    title: "25N NO a la violencia de género",
    date: "27 noviembre, 2025",
    category: "Igualdad",
    excerpt: "Manifiesto y actividades de concienciación contra la violencia de género en el IES Cura Valera."
  }
];

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Visual Background - This sits behind the 'Floating' menu visually if we adjusted negative margins, using simple full width here */}
      <div className="relative h-[400px] w-full -mt-32 mb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50 z-10"></div>
        {/* Placeholder for School Image - using a gradient/colored div since we don't have the file */}
        <div className="w-full h-full bg-slate-400 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
          {/* Simulated Building */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-amber-100 opacity-50 transform skew-y-2"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white/50 text-4xl font-bold uppercase tracking-widest">Vista Aérea del Centro</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 uppercase border-b-2 border-red-500 pb-1">Últimas Noticias</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {posts.map(post => (
                <div key={post.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  {/* Card Header Color Stripe */}
                  <div className="h-1 w-full bg-gradient-to-r from-red-500 to-red-600"></div>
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

            <div className="mt-12 text-center">
              <button className="bg-white border-2 border-red-500 text-red-500 px-8 py-3 rounded-full font-bold hover:bg-red-500 hover:text-white transition-colors uppercase text-sm tracking-wide">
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
