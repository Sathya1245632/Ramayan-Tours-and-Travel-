'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Star, ArrowRight, MapPin, Clock, Sparkles, Phone, ShieldCheck, HelpCircle, ChevronDown, MessageCircle } from 'lucide-react';
import { destinations, reviews, stats } from '@/lib/data';

const faqs = [
    {
        question: 'What services does Ramayan Tours & Travels provide?',
        answer: 'We provide tour packages, travel services, pilgrimage tours, taxi services, and customized travel packages.',
    },
    {
        question: 'Do you offer affordable and budget-friendly tour packages?',
        answer: 'Yes, we offer affordable and budget-friendly tour packages for families, groups, and individual travelers.',
    },
    {
        question: 'Do you provide local and outstation taxi services?',
        answer: 'Yes, we provide local taxi and outstation taxi services at affordable prices.',
    },
    {
        question: 'Can I book a multi-destination tour?',
        answer: 'Yes, we offer multi-destination tour packages covering different tourist and pilgrimage destinations.',
    },
    {
        question: 'Do you offer customized travel packages?',
        answer: 'Yes, our customized and budget-friendly travel packages can be planned according to your destination, budget, and travel requirements.',
    },
];

export default function OriginalHomePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const handleSearch = () => {
        if (searchQuery.trim()) {
            window.location.href = `/ai-planner?q=${encodeURIComponent(searchQuery)}`;
        }
    };

    return (
        <div className="min-h-screen bg-gray-950">
            {/* ─── HERO SECTION ─────────────────────────────── */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
                    style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1920&q=90')`,
                    }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-950/95 via-gray-950/75 to-orange-950/40" />

                {/* Sacred pattern */}
                <div className="absolute inset-0 temple-pattern opacity-30" />

                {/* Floating Om symbols */}
                <div className="absolute top-32 right-16 text-6xl opacity-10 animate-float om-glow select-none">🕉️</div>
                <div className="absolute bottom-40 left-12 text-4xl opacity-10 animate-float select-none" style={{ animationDelay: '2s' }}>🪔</div>
                <div className="absolute top-1/3 right-1/4 text-3xl opacity-10 animate-float select-none" style={{ animationDelay: '1s' }}>✨</div>

                {/* Hero Content */}
                <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/15 border border-orange-500/30 rounded-full text-orange-300 text-sm font-medium mb-8 backdrop-blur-sm">
                        <Sparkles className="w-4 h-4" />
                        <span>AI-Powered Pilgrimage Planning</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1] font-poppins">
                        Plan Your Sacred Journey{' '}
                        <span className="gradient-text">with AI</span>
                    </h1>

                    <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-10 md:mb-12 max-w-3xl mx-auto leading-relaxed px-2">
                        Smart pilgrimage planning for India's holiest destinations. From Tirupati to Rameshwaram — crafted with devotion, powered by AI.
                    </p>

                    {/* AI Search Bar */}
                    <div className="max-w-2xl mx-auto mb-8">
                        <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center bg-gray-900/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-white/10 hover:border-orange-500/40 transition-all shadow-2xl shadow-black/50 overflow-hidden">
                            <div className="relative flex-1 flex items-center">
                                <Search className="absolute left-5 w-5 h-5 text-orange-400 shrink-0" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                    placeholder='Try: "4 day trip to Rameshwaram"'
                                    className="w-full bg-transparent text-white pl-14 pr-4 py-5 text-base outline-none placeholder:text-gray-500"
                                />
                            </div>
                            <button
                                onClick={handleSearch}
                                className="m-2 sm:m-2 px-6 py-4 sm:py-3.5 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-orange-500/40 transition-all whitespace-nowrap"
                            >
                                <span className="sm:hidden">Generate Trip</span>
                                <span className="hidden sm:inline">✨ Generate My Trip</span>
                            </button>
                        </div>

                        {/* Quick suggestions */}
                        <div className="flex flex-wrap justify-center gap-2 mt-4">
                            {[
                                '🛕 Tirupati',
                                '🌊 Rameshwaram',
                                '✈️ South Circuit',
                                '🏛️ Madurai',
                            ].map((suggestion) => (
                                <button
                                    key={suggestion}
                                    onClick={() => setSearchQuery(suggestion.replace(/^[^\s]+ /, ''))}
                                    className="px-4 py-2 text-xs text-gray-300 bg-white/5 border border-white/10 rounded-full hover:border-orange-500/40 hover:text-orange-300 transition-all"
                                >
                                    {suggestion}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Trust badges */}
                    <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400 mt-10">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 font-semibold">
                            <ShieldCheck className="w-4 h-4 text-green-400" />
                            <span>Govt. MSME Reg: UDYAM-TN-19-0011517</span>
                        </div>
                        {[
                            { icon: '⭐', text: '4.9/5 from 50,000+ pilgrims' },
                            { icon: '🛡️', text: '100% Verified Local Guides' },
                            { icon: '📞', text: '24/7 Support: +91 63858 55695' },
                        ].map(({ icon, text }) => (
                            <div key={text} className="flex items-center gap-2">
                                <span>{icon}</span>
                                <span>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── STATS SECTION ─────────────────────────────── */}
            <section className="py-16 bg-gradient-to-r from-orange-500/10 via-yellow-500/5 to-orange-500/10 border-y border-orange-500/20">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map(({ label, value, suffix }) => (
                            <div key={label} className="text-center">
                                <div className="text-4xl font-black gradient-text mb-1">
                                    {value.toLocaleString()}{suffix}
                                </div>
                                <div className="text-gray-400 text-sm">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── DESTINATIONS ─────────────────────────────── */}
            <section className="py-16 md:py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="badge-saffron inline-block mb-4">🗺️ Sacred Destinations</div>
                        <h2 className="section-title gradient-text mb-4">Explore Holy Sites</h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            From the shores of Rameshwaram to the hills of Tirupati — discover India's most divine pilgrimage destinations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {destinations.slice(0, 6).map((dest) => (
                            <Link
                                key={dest.id}
                                href={`/destinations/${dest.id}`}
                                className="group relative block w-full h-72 sm:h-80 overflow-hidden rounded-2xl card-hover cursor-pointer"
                            >
                                <Image
                                    src={dest.image}
                                    alt={dest.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/30 to-transparent" />

                                <div className="absolute top-4 left-4">
                                    <span className="badge-saffron text-xs">{dest.category}</span>
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <h3 className="text-white font-bold text-xl font-poppins">{dest.name}</h3>
                                    <div className="flex items-center gap-1 text-gray-300 text-sm mt-1">
                                        <MapPin className="w-3.5 h-3.5 text-orange-400" />
                                        <span>{dest.state}</span>
                                        <span className="mx-2 text-gray-600">•</span>
                                        <Clock className="w-3.5 h-3.5 text-orange-400" />
                                        <span>{dest.duration}</span>
                                    </div>
                                    <div className="flex items-center justify-between mt-3">
                                        <div />
                                        <span className="text-gray-400 group-hover:text-orange-400 transition-colors flex items-center gap-1 text-sm">
                                            Explore <ArrowRight className="w-3.5 h-3.5" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="text-center">
                        <Link
                            href="/destinations"
                            className="inline-flex items-center gap-2 px-8 py-4 border border-orange-500/40 text-orange-400 rounded-full hover:bg-orange-500/10 hover:border-orange-500 transition-all font-medium"
                        >
                            View All Destinations
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ─── WHY CHOOSE US ─────────────────────────────── */}
            <section className="py-16 md:py-24 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="badge-saffron inline-block mb-4">🤖 AI-Powered</div>
                            <h2 className="section-title gradient-text mb-6">Your AI Pilgrimage Companion</h2>
                            <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                Our cutting-edge AI understands the sacred significance of each destination and crafts deeply personalized itineraries — balancing spiritual rituals, sightseeing, travel time, and budget.
                            </p>

                            <div className="space-y-4 mb-8">
                                {[
                                    { icon: '🗓️', title: 'Day-by-Day Itinerary', desc: 'Detailed temple visit schedules with auspicious timing' },
                                    { icon: '🏨', title: 'Smart Hotel Selection', desc: 'Hotels curated based on proximity to temples and budget' },
                                    { icon: '🛣️', title: 'Optimal Routes', desc: 'AI-optimized travel routes saving time and cost' },
                                    { icon: '💰', title: 'Budget Forecasting', desc: 'Accurate cost breakdowns before you book' },
                                ].map(({ icon, title, desc }) => (
                                    <div key={title} className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-xl border border-white/5 hover:border-orange-500/20 transition-colors">
                                        <span className="text-2xl">{icon}</span>
                                        <div>
                                            <div className="text-white font-semibold">{title}</div>
                                            <div className="text-gray-400 text-sm mt-0.5">{desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href="/ai-planner"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all"
                            >
                                <Sparkles className="w-5 h-5" />
                                Try AI Planner Free
                            </Link>
                        </div>

                        {/* AI Planner Preview */}
                        <div className="relative">
                            <div className="bg-gray-900 rounded-2xl border border-white/10 p-6 shadow-2xl">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex items-center justify-center p-1 shadow-md">
                                        <Image
                                            src="/images/brand-emblem-transparent.png"
                                            alt="Ramayan AI"
                                            width={40}
                                            height={40}
                                            className="object-contain"
                                        />
                                    </div>
                                    <div>
                                        <div className="text-white font-semibold">AI Trip Planner</div>
                                        <div className="text-green-400 text-xs flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                                            Generating itinerary...
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-800/50 rounded-xl p-4 mb-4 border border-orange-500/20">
                                    <div className="text-orange-400 text-xs font-semibold mb-2">Your Query:</div>
                                    <div className="text-white text-sm">"4 day pilgrimage trip to Rameshwaram and Madurai, budget ₹15,000"</div>
                                </div>

                                <div className="space-y-3">
                                    {[
                                        { day: 'Day 1', title: 'Arrival → Madurai', desc: 'Check-in + Meenakshi Temple evening darshan + Aarti' },
                                        { day: 'Day 2', title: 'Madurai Deep Dive', desc: 'Temple rituals + Thirumalai Nayak Palace + Local cuisine' },
                                        { day: 'Day 3', title: 'Madurai → Rameshwaram', desc: 'Road trip via Pamban Bridge + Ramanathaswamy darshan' },
                                        { day: 'Day 4', title: 'Dhanushkodi + Return', desc: '22 Theerthams + Beach + Return journey' },
                                    ].map(({ day, title, desc }, i) => (
                                        <div key={day} className="flex items-start gap-3">
                                            <div className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${i === 0 ? 'bg-orange-500 text-white' : 'bg-gray-700 text-gray-300'
                                                }`}>
                                                {i + 1}
                                            </div>
                                            <div>
                                                <div className="text-orange-400 text-xs font-medium">{day} – {title}</div>
                                                <div className="text-gray-400 text-xs mt-0.5">{desc}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                                    <div className="text-green-400 text-sm font-bold">Estimated: ₹14,200</div>
                                    <button className="text-xs text-orange-400 bg-orange-500/10 border border-orange-500/30 px-4 py-2 rounded-full hover:bg-orange-500/20 transition-colors">
                                        Customize & Book →
                                    </button>
                                </div>
                            </div>

                            {/* Decorative glow */}
                            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-3xl -z-10 blur-xl" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── REVIEWS SECTION ─────────────────────────── */}
            <section className="py-24 px-4 bg-gradient-to-b from-gray-900 to-gray-950">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="badge-saffron inline-block mb-4">⭐ Testimonials</div>
                        <h2 className="section-title gradient-text mb-4">Pilgrim Stories</h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Real experiences from real pilgrims who found their sacred connection through Ramayan Tours.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {reviews.slice(0, 3).map((review) => (
                            <div
                                key={review.id}
                                className="bg-gray-900 rounded-2xl p-6 border border-white/5 hover:border-orange-500/20 card-hover"
                            >
                                <div className="flex items-center gap-1 mb-4">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < ((review as any).rating || 5) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}`}
                                        />
                                    ))}
                                </div>

                                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                                    "{review.review}"
                                </p>

                                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-700">
                                        <Image
                                            src={review.avatar}
                                            alt={review.name}
                                            width={40}
                                            height={40}
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <div className="text-white font-semibold text-sm">{review.name}</div>
                                        <div className="text-gray-500 text-xs">{review.location} • {review.destination}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <Link
                            href="/reviews"
                            className="inline-flex items-center gap-2 px-8 py-4 border border-orange-500/40 text-orange-400 rounded-full hover:bg-orange-500/10 hover:border-orange-500 transition-all font-medium"
                        >
                            Read All Reviews
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ─── FAQ SECTION ─────────────────────────────── */}
            <section className="py-20 md:py-28 px-4 bg-gradient-to-b from-gray-950 via-gray-900/60 to-gray-950 border-t border-white/5">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12 md:mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs sm:text-sm font-bold tracking-wide uppercase mb-4">
                            <HelpCircle className="w-4 h-4 text-orange-400" />
                            <span>Frequently Asked Questions</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 font-poppins">
                            Got Questions? <span className="gradient-text">We Have Answers</span>
                        </h2>
                        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
                            Everything you need to know about our pilgrimage tour packages, local & outstation taxi services, and custom travel bookings.
                        </p>
                    </div>

                    {/* FAQ Items */}
                    <div className="space-y-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openFaq === index;
                            return (
                                <div
                                    key={index}
                                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen
                                            ? 'bg-gray-900 border-orange-500/40 shadow-xl shadow-orange-500/5'
                                            : 'bg-gray-900/60 border-white/5 hover:border-orange-500/20 hover:bg-gray-900/90'
                                        }`}
                                >
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        aria-expanded={isOpen}
                                        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div
                                                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-poppins shrink-0 transition-colors ${isOpen
                                                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-md'
                                                        : 'bg-white/5 text-orange-400 border border-white/10'
                                                    }`}
                                            >
                                                0{index + 1}
                                            </div>
                                            <h3 className="text-base sm:text-lg font-bold text-white font-poppins">
                                                {faq.question}
                                            </h3>
                                        </div>
                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-orange-500/20 text-orange-400' : 'bg-white/5 text-gray-400'
                                                }`}
                                        >
                                            <ChevronDown className="w-4 h-4" />
                                        </div>
                                    </button>
                                    {isOpen && (
                                        <div className="px-6 pb-6 pt-1 text-gray-300 text-sm sm:text-base leading-relaxed pl-16 border-t border-white/5">
                                            <p className="bg-orange-500/5 border-l-2 border-orange-500 pl-4 py-2 rounded-r-lg">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Quick Inquiry / Support Banner */}
                    <div className="mt-10 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-orange-500/10 via-yellow-500/5 to-orange-500/10 border border-orange-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div>
                            <h4 className="font-bold text-white text-base sm:text-lg mb-1">Have a specific itinerary or custom requirement?</h4>
                            <p className="text-xs sm:text-sm text-gray-400">Our travel experts are available 24/7 to plan your personalized trip.</p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <a
                                href="https://wa.me/916385855695?text=Hi%20Ramayan%20Tours,%20I%20would%20like%20to%20know%20more%20about%20your%20travel%20packages%20and%20taxi%20services."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2.5 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5"
                            >
                                <MessageCircle className="w-4 h-4" />
                                WhatsApp Us
                            </a>
                            <a
                                href="tel:+916385855695"
                                className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-md shadow-orange-500/20 flex items-center gap-1.5"
                            >
                                <Phone className="w-4 h-4" />
                                Call +91 63858 55695
                            </a>
                        </div>
                    </div>
                </div>

                {/* FAQ Schema for Google Search Rich Results */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'FAQPage',
                            mainEntity: faqs.map((faq) => ({
                                '@type': 'Question',
                                name: faq.question,
                                acceptedAnswer: {
                                    '@type': 'Answer',
                                    text: faq.answer,
                                },
                            })),
                        }),
                    }}
                />
            </section>

            {/* ─── CTA SECTION ─────────────────────────────── */}
            <section className="py-16 md:py-24 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="relative bg-gradient-to-br from-orange-500/20 via-yellow-500/10 to-orange-500/5 rounded-3xl border border-orange-500/20 p-6 sm:p-12 overflow-hidden">
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center shadow-2xl border-2 border-orange-500/30 bg-white p-1.5">
                                    <Image
                                        src="/images/brand-emblem-square.png"
                                        alt="Ramayan Tours & Travels"
                                        width={64}
                                        height={64}
                                        className="object-contain w-full h-full"
                                    />
                                </div>
                                <div className="text-left">
                                    <div className="text-white font-black text-2xl sm:text-3xl font-poppins leading-none">Ramayan</div>
                                    <div className="text-orange-400 text-xs font-bold tracking-[0.25em] mt-1 uppercase">TOURS & TRAVELS</div>
                                </div>
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 font-poppins px-2">
                                Begin Your Sacred Journey Today
                            </h2>
                            <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
                                Let AI plan the perfect pilgrimage for you. Personalized itineraries in seconds.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/ai-planner"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-1 transition-all"
                                >
                                    <Sparkles className="w-5 h-5" />
                                    Plan with AI
                                </Link>
                                <a
                                    href="tel:+916385855695"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white rounded-full font-semibold text-lg hover:border-orange-500/50 hover:bg-orange-500/10 transition-all"
                                >
                                    <Phone className="w-5 h-5" />
                                    Call Us Now: +91 63858 55695
                                </a>
                                <a
                                    href="tel:+916374811010"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white rounded-full font-semibold text-lg hover:border-orange-500/50 hover:bg-orange-500/10 transition-all"
                                >
                                    <Phone className="w-5 h-5" />
                                    Alt: +91 63748 11010
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
