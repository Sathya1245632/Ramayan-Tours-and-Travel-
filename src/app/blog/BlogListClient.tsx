'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, User, ArrowRight, Search, BookOpen } from 'lucide-react';

interface BlogPost {
    id: number | string;
    title: string;
    excerpt: string;
    image: string;
    category: string;
    author: string;
    date: string;
    readTime: string;
    slug: string;
}

interface Props {
    posts: BlogPost[];
}

const categories = ['All', 'Travel Guide', 'Temple Guide', 'Technology'];

export default function BlogListClient({ posts }: Props) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const filtered = (posts || []).filter((p) => {
        const titleMatch = (p.title || '').toLowerCase().includes(search.toLowerCase());
        const excerptMatch = (p.excerpt || '').toLowerCase().includes(search.toLowerCase());
        const matchSearch = titleMatch || excerptMatch;
        const matchCat = category === 'All' || p.category === category;
        return matchSearch && matchCat;
    });

    const featuredPost = filtered.length > 0 ? filtered[0] : null;
    const remainingPosts = filtered.length > 1 ? filtered.slice(1) : [];

    return (
        <div className="min-h-screen bg-gray-950 pt-24 pb-20">
            {/* Header */}
            <div className="relative py-16 md:py-20 px-4 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-yellow-500/5" />
                <div className="temple-pattern absolute inset-0 opacity-40" />
                <div className="relative z-10 max-w-3xl mx-auto">
                    <div className="badge-saffron inline-flex items-center gap-2 mb-4">
                        <BookOpen className="w-4 h-4 text-orange-400" />
                        <span>Travel Blog & Sacred Stories</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-poppins mb-4">
                        Sacred Stories & <span className="gradient-text">Travel Guides</span>
                    </h1>
                    <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
                        Expert insights, temple darshan guides, and traveler stories to help you plan an unforgettable pilgrimage.
                    </p>
                </div>
            </div>

            {/* Search & Filter */}
            <div className="max-w-7xl mx-auto px-4 mb-10">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search temple guides, routes, itineraries..."
                            className="w-full bg-gray-900/90 text-white pl-12 pr-4 py-3.5 rounded-xl border border-white/10 focus:border-orange-500/60 focus:outline-none placeholder:text-gray-500 text-sm transition-all"
                        />
                    </div>
                    <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                                    category === cat
                                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg shadow-orange-500/20'
                                        : 'bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-white border border-white/10'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* No Results */}
            {filtered.length === 0 && (
                <div className="max-w-md mx-auto text-center py-20 px-4">
                    <div className="text-5xl mb-4">🔍</div>
                    <h3 className="text-xl font-bold text-white mb-2 font-poppins">No Articles Found</h3>
                    <p className="text-gray-400 text-sm mb-6">
                        We couldn't find any articles matching "{search}". Try searching with different keywords or reset filters.
                    </p>
                    <button
                        onClick={() => {
                            setSearch('');
                            setCategory('All');
                        }}
                        className="px-6 py-2.5 bg-orange-500/20 text-orange-400 border border-orange-500/40 rounded-full text-sm font-semibold hover:bg-orange-500/30 transition-all"
                    >
                        Reset All Filters
                    </button>
                </div>
            )}

            {/* Featured Post */}
            {featuredPost && (
                <div className="max-w-7xl mx-auto px-4 mb-12">
                    <Link href={`/blog/${featuredPost.slug}`}>
                        <div className="group relative rounded-3xl overflow-hidden h-96 card-hover cursor-pointer border border-white/10 shadow-2xl bg-gray-900">
                            <Image
                                src={featuredPost.image}
                                alt={featuredPost.title}
                                fill
                                priority
                                sizes="(max-width: 1280px) 100vw, 1280px"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent" />
                            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end">
                                <div className="badge-saffron inline-block mb-3 self-start text-xs font-bold uppercase tracking-wider">
                                    {featuredPost.category}
                                </div>
                                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white font-poppins mb-3 max-w-2xl group-hover:text-orange-400 transition-colors leading-tight">
                                    {featuredPost.title}
                                </h2>
                                <p className="text-gray-300 text-sm sm:text-base mb-4 max-w-2xl line-clamp-2 leading-relaxed">
                                    {featuredPost.excerpt}
                                </p>
                                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-400">
                                    <div className="flex items-center gap-1.5">
                                        <User className="w-4 h-4 text-orange-400" />
                                        <span>{featuredPost.author}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-4 h-4 text-orange-400" />
                                        <span>{featuredPost.readTime}</span>
                                    </div>
                                    <span>{featuredPost.date}</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>
            )}

            {/* Blog Grid */}
            {remainingPosts.length > 0 && (
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {remainingPosts.map((post) => (
                            <Link
                                key={post.id}
                                href={`/blog/${post.slug}`}
                                className="bg-gray-900 rounded-2xl overflow-hidden border border-white/5 hover:border-orange-500/40 card-hover group shadow-xl flex flex-col h-full"
                            >
                                <div className="relative h-52 overflow-hidden bg-gray-800">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-3 left-3">
                                        <span className="badge-saffron text-xs font-semibold">{post.category}</span>
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <h3 className="text-white font-bold text-lg font-poppins mb-2 line-clamp-2 group-hover:text-orange-400 transition-colors leading-snug">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-400 text-xs sm:text-sm mb-6 line-clamp-3 leading-relaxed flex-1">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-white/5 mt-auto">
                                        <div className="flex items-center gap-2">
                                            <span>{post.author}</span>
                                            <span>•</span>
                                            <span>{post.readTime}</span>
                                        </div>
                                        <span className="text-orange-400 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                                            Read <ArrowRight className="w-3.5 h-3.5" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
