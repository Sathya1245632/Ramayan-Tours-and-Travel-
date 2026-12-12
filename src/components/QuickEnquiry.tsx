'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { trackLead } from '@/lib/gtag';

export default function QuickEnquiry({ trip = '', source }: { trip?: string; source: string }) {
    const [form, setForm] = useState({ name: '', phone: '', pickup: '', date: '', people: '2' });

    const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm((f) => ({ ...f, [key]: e.target.value }));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const message = [
            'New website enquiry',
            trip && `Trip: ${trip}`,
            `Name: ${form.name}`,
            `Phone: ${form.phone}`,
            `Pickup: ${form.pickup}`,
            `Date: ${form.date}`,
            `People: ${form.people}`,
        ].filter(Boolean).join('\n');
        trackLead(source);
        window.open(`https://wa.me/916385855695?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <form onSubmit={handleSubmit} className="bg-gray-900 border border-orange-500/30 rounded-2xl p-6 text-left">
            <h2 className="text-white font-bold text-xl mb-1">Get a price on WhatsApp</h2>
            <p className="text-gray-400 text-sm mb-4">Fill this in, then press send in WhatsApp.</p>
            <div className="space-y-3">
                <input required aria-label="Your name" placeholder="Your name" value={form.name} onChange={set('name')} className="input-sacred w-full" />
                <input required type="tel" inputMode="tel" aria-label="Phone number" placeholder="Phone number" value={form.phone} onChange={set('phone')} className="input-sacred w-full" />
                <input required aria-label="Pickup place" placeholder="Pickup place" value={form.pickup} onChange={set('pickup')} className="input-sacred w-full" />
                <div className="grid grid-cols-2 gap-3">
                    <input required type="date" aria-label="Travel date" value={form.date} onChange={set('date')} className="input-sacred w-full" />
                    <input required type="number" min="1" max="60" aria-label="Number of people" value={form.people} onChange={set('people')} className="input-sacred w-full" />
                </div>
                <button type="submit" className="w-full py-3.5 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl flex items-center justify-center gap-2">
                    <MessageCircle className="w-5 h-5" /> Send on WhatsApp
                </button>
            </div>
        </form>
    );
}
