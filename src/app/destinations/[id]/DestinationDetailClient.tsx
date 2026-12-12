'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, CheckCircle, Info, Sparkles, Phone, MessageCircle } from 'lucide-react';

interface Props {
    dest: any;
    relatedPackages?: any[];
}

export default function DestinationDetailClient({ dest, relatedPackages = [] }: Props) {
    if (!dest) return null;

    const highlights: string[] = dest.highlights || [];
    const temples: string[] = dest.temples || [];
    const travelTips: string[] = dest.travelTips || [];

    return (
        <div className="min-h-screen bg-gray-950 pt-20">
            {/* Hero */}
            <div className="relative h-[55vh] md:h-[65vh] overflow-hidden">
                <Image
                    src={dest.image || '/images/velankanni.png'}
                    alt={dest.name}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-7xl mx-auto">
                    <div className="badge-saffron inline-block mb-3">{dest.category || 'Spiritual'}</div>
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-2 font-poppins">{dest.name}</h1>
                    <div className="flex items-center gap-4 text-gray-300 text-sm md:text-base">
                        <div className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-orange-400" />
                            <span>{dest.state}, India</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-gray-900 rounded-3xl p-6 sm:p-8 border border-white/5 shadow-xl">
                            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 font-poppins">About {dest.name}</h2>
                            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">{dest.description}</p>
                        </div>

                        {/* Highlights */}
                        {highlights.length > 0 && (
                            <div className="bg-gray-900 rounded-3xl p-6 sm:p-8 border border-white/5 shadow-xl">
                                <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 font-poppins">✨ Key Highlights</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {highlights.map((h: string) => (
                                        <div key={h} className="flex items-center gap-3 text-gray-300 p-3 bg-white/5 rounded-xl border border-white/5">
                                            <CheckCircle className="w-5 h-5 text-orange-400 shrink-0" />
                                            <span className="text-sm sm:text-base font-medium">{h}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Temples / Shrines */}
                        {temples.length > 0 && (
                            <div className="bg-gray-900 rounded-3xl p-6 sm:p-8 border border-white/5 shadow-xl">
                                <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 font-poppins">🏛️ Sacred Shrines & Attractions</h2>
                                <div className="space-y-3">
                                    {temples.map((temple: string, i: number) => (
                                        <div key={temple} className="flex items-center gap-4 p-4 bg-orange-500/5 border border-orange-500/20 rounded-2xl">
                                            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                                                {i + 1}
                                            </span>
                                            <span className="text-gray-200 font-medium text-sm sm:text-base">{temple}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Travel Tips */}
                        {travelTips.length > 0 && (
                            <div className="bg-gray-900 rounded-3xl p-6 sm:p-8 border border-white/5 shadow-xl">
                                <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-2 font-poppins">
                                    <Info className="w-6 h-6 text-orange-400" />
                                    Travel Tips
                                </h2>
                                <div className="space-y-3">
                                    {travelTips.map((tip: string) => (
                                        <div key={tip} className="flex items-start gap-3 text-gray-300 bg-white/5 p-4 rounded-xl border border-white/5">
                                            <span className="text-orange-400 text-lg">💡</span>
                                            <span className="text-sm sm:text-base">{tip}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Info */}
                        <div className="bg-gray-900 rounded-3xl p-6 sm:p-8 border border-white/5 sticky top-28 shadow-xl">
                            <h3 className="text-white font-bold text-lg mb-4 font-poppins">Trip Details</h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-gray-400 py-2.5 border-b border-white/5">
                                    <span>Duration</span>
                                    <span className="text-white font-semibold">{dest.duration}</span>
                                </div>
                                <div className="flex justify-between text-gray-400 py-2.5 border-b border-white/5">
                                    <span>State</span>
                                    <span className="text-white font-semibold">{dest.state}</span>
                                </div>
                                <div className="flex justify-between text-gray-400 py-2.5 border-b border-white/5">
                                    <span>Verified Cabs</span>
                                    <span className="text-green-400 font-semibold">Available 24/7</span>
                                </div>
                            </div>

                            <div className="mt-6 space-y-3">
                                <Link
                                    href={`/booking?destination=${encodeURIComponent(dest.name)}`}
                                    className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 hover:scale-[1.02] transition-all text-sm"
                                >
                                    <Sparkles className="w-4 h-4" /> Book Cab / Tour Package
                                </Link>
                                <a
                                    href={`https://wa.me/916385855695?text=${encodeURIComponent(`Hi Ramayan Tours, I want to plan a trip to ${dest.name}`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-green-500/10 border border-green-500/30 text-green-400 font-semibold rounded-xl hover:bg-green-500/20 transition-all text-sm"
                                >
                                    <MessageCircle className="w-4 h-4" /> WhatsApp Us
                                </a>
                                <a
                                    href="tel:+916385855695"
                                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-white/5 border border-white/10 text-gray-300 font-semibold rounded-xl hover:bg-white/10 transition-all text-sm"
                                >
                                    <Phone className="w-4 h-4 text-orange-400" /> Call +91 63858 55695
                                </a>
                            </div>
                        </div>

                        {/* Related Packages */}
                        {relatedPackages.length > 0 && (
                            <div className="bg-gray-900 rounded-3xl p-6 border border-white/5 shadow-xl">
                                <h3 className="text-white font-bold text-lg mb-4 font-poppins">Related Packages</h3>
                                <div className="space-y-3">
                                    {relatedPackages.slice(0, 3).map((pkg: any) => (
                                        <div key={pkg.id} className="p-4 bg-gray-800/80 rounded-2xl border border-white/5">
                                            <div className="text-white font-semibold text-sm mb-1">{pkg.name}</div>
                                            <div className="flex items-center justify-between mt-2">
                                                <span className="text-orange-400 font-bold text-sm">{pkg.price}</span>
                                                <Link
                                                    href={`/packages/${pkg.id}`}
                                                    className="text-xs px-3.5 py-1.5 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-full font-semibold"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
