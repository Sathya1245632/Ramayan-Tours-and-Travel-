'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, Twitter, ShieldCheck } from 'lucide-react';
import CertificateModal from '@/components/CertificateModal';

export default function Footer() {
    const [isCertOpen, setIsCertOpen] = useState(false);
    return (
        <footer className="bg-gray-950 border-t border-white/10 pt-20 pb-8">
            {/* Sacred pattern overlay */}
            <div className="temple-pattern absolute inset-0 pointer-events-none opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-6 group cursor-pointer inline-flex">
                            <div className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center shadow-2xl border-2 border-orange-500/30 bg-white p-1 group-hover:border-orange-400 group-hover:scale-105 transition-all duration-300">
                                <Image
                                    src="/images/brand-emblem-square.png"
                                    alt="Ramayan Tours & Travels Emblem"
                                    width={56}
                                    height={56}
                                    className="object-contain w-full h-full"
                                />
                            </div>
                            <div>
                                <div className="text-white font-black text-2xl font-poppins tracking-tight group-hover:text-orange-400 transition-colors">Ramayan</div>
                                <div className="text-orange-400 text-[11px] font-bold tracking-[0.22em] mt-1 opacity-90 group-hover:opacity-100 transition-opacity uppercase">TOURS & TRAVELS</div>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            India's most trusted AI-powered pilgrimage travel platform. We craft sacred journeys that connect you to the divine.
                        </p>
                        <div className="flex gap-3">
                            {[
                                { icon: Instagram, href: 'https://www.instagram.com/ramayan_tours_and_travels?stkn=ZjRsOGJ1cDFjeG5n', color: 'hover:text-pink-400 hover:border-pink-500/50 hover:bg-pink-500/10', label: 'Follow Ramayan Tours on Instagram' },
                                { icon: Facebook, href: 'https://www.facebook.com/ramayantoursandtravels', color: 'hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/10', label: 'Follow Ramayan Tours on Facebook' },
                                { icon: Youtube, href: 'https://www.youtube.com/@ramayantoursandtravels', color: 'hover:text-red-400 hover:border-red-500/50 hover:bg-red-500/10', label: 'Subscribe on YouTube' },
                                { icon: Twitter, href: 'https://twitter.com/ramayantours', color: 'hover:text-sky-400 hover:border-sky-500/50 hover:bg-sky-500/10', label: 'Follow on Twitter' },
                            ].map(({ icon: Icon, href, color, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    title={label}
                                    className={`w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-gray-400 ${color} border border-white/10 transition-all hover:scale-105`}
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
                            <span className="w-6 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500" />
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { href: '/', label: 'Home' },
                                { href: '/destinations', label: 'Destinations' },
                                { href: '/packages', label: 'Tour Packages' },
                                { href: '/ai-planner', label: 'AI Trip Planner' },
                                { href: '/blog', label: 'Travel Blog' },
                                { href: '/reviews', label: 'Customer Reviews' },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-orange-400 text-sm transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Popular Destinations */}
                    <div>
                        <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
                            <span className="w-6 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500" />
                            Destinations
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { href: '/destinations/rameshwaram', label: 'Rameshwaram' },
                                { href: '/destinations/madurai', label: 'Madurai' },
                                { href: '/destinations/tirupati', label: 'Tirupati' },
                                { href: '/destinations/kanyakumari', label: 'Kanyakumari' },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-orange-400 text-sm transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
                            <span className="w-6 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500" />
                            Contact Us
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                                <div>
                                    <a href="tel:+916385855695" className="block text-white text-sm hover:text-orange-400 transition-colors">+91 63858 55695</a>
                                    <a href="tel:+916374811010" className="block text-white text-sm hover:text-orange-400 transition-colors">+91 63748 11010</a>
                                    <div className="text-gray-400 text-xs">Mon–Sun, 24/7 Support</div>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                                <div>
                                    <div className="text-white text-sm">Ramayantoursandtravels@gmail.com</div>
                                    <div className="text-gray-400 text-xs">24/7 support</div>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                                <div>
                                    <div className="text-white text-sm">Middle Street, Near Main Temple West Gate</div>
                                    <div className="text-gray-400 text-xs">Rameshwaram – 623526</div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
                        <p className="text-gray-500 text-sm">
                            © 2026 Ramayan Tours and Travels. All rights reserved.
                        </p>
                        <button
                            type="button"
                            onClick={() => setIsCertOpen(true)}
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-xs hover:bg-green-500/20 transition-all cursor-pointer font-medium"
                        >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Govt. MSME Reg: UDYAM-TN-19-0011517</span>
                        </button>
                    </div>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="text-gray-500 hover:text-orange-400 text-sm transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="/contact" className="text-gray-500 hover:text-orange-400 text-sm transition-colors">
                            Refund Policy
                        </Link>
                    </div>
                </div>
            </div>

            {/* Certificate Modal */}
            <CertificateModal isOpen={isCertOpen} onClose={() => setIsCertOpen(false)} />
        </footer>
    );
}
