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
    <div className="container mx-auto px-4 py-8">
      {/* Hero / Banner Section */}
      <section className="mb-12 relative h-64 md:h-96 rounded-xl overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-blue-900/60 z-10 flex flex-col justify-center items-center text-white p-4 text-center">
          <div className="relative w-32 h-32 mb-4 bg-white rounded-full p-2">
            <Image src="/logo.png" alt="Logo IES Cura Valera" fill className="object-contain p-2" />
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mb-2 text-shadow">IES CURA VALERA</h1>
          <p className="text-xl md:text-2xl font-light">Enseñanza de Calidad</p>
        </div>
        {/* Abstract background since we don't have the real hero image */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-teal-500"></div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content Area */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
            <h2 className="text-3xl font-bold text-gray-800">Últimas Noticias</h2>
          </div>

          <div className="grid gap-4">
            {posts.map(post => (
              <PostCard
                key={post.id}
                title={post.title}
                date={post.date}
                category={post.category}
                excerpt={post.excerpt}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="bg-white border border-blue-600 text-blue-600 px-6 py-3 rounded-full font-bold hover:bg-blue-600 hover:text-white transition-colors uppercase text-sm tracking-wide">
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
  );
}
