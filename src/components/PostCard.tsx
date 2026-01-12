import Link from "next/link";

interface PostProps {
    title: string;
    date: string;
    excerpt: string;
    category?: string;
}

export default function PostCard({ title, date, excerpt, category = "Noticias" }: PostProps) {
    return (
        <article className="mb-8 border-b border-gray-100 pb-8 last:border-0">
            <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded uppercase">{category}</span>
                <time className="text-xs text-gray-500">{date}</time>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors">
                <Link href="#">{title}</Link>
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
                {excerpt}
            </p>

            <Link href="#" className="inline-flex items-center text-blue-600 font-medium hover:underline">
                Leer más
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
            </Link>
        </article>
    );
}
