import Link from "next/link";

interface PostProps {
    title: string;
    date: string;
    excerpt: string;
    category?: string;
}

export default function PostCard({ title, date, excerpt, category = "Noticias" }: PostProps) {
    return (
        <article className="h-full flex flex-col">
            <div className="flex items-center gap-3 mb-3 text-xs uppercase tracking-wider font-semibold">
                <span className="text-red-600">{category}</span>
                <span className="text-gray-300">/</span>
                <time className="text-gray-400">{date}</time>
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-4 hover:text-red-600 transition-colors leading-snug">
                <Link href="#">{title}</Link>
            </h2>

            <p className="text-gray-600 mb-6 leading-relaxed flex-grow text-sm">
                {excerpt}
            </p>

            <Link href="#" className="inline-flex items-center text-red-600 font-bold text-xs uppercase tracking-wide hover:underline mt-auto">
                Leer más
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
            </Link>
        </article>
    );
}
