import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { destinations, packages, taxiPackages } from '@/lib/data';
import DestinationDetailClient from './DestinationDetailClient';

interface Props {
    params: { id: string };
}

export async function generateStaticParams() {
    return destinations.map((d) => ({
        id: d.id,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const rawId = params?.id || '';
    const dest = destinations.find((d) => d.id === rawId || d.id === decodeURIComponent(rawId));

    if (!dest) {
        return {
            title: 'Destination Not Found | Ramayan Tours & Travels',
            description: 'The requested pilgrimage destination was not found.',
        };
    }

    const title = `${dest.name} Pilgrimage & Temple Tour Guide (${dest.state})`;
    const templesList = (dest.temples || []).slice(0, 2).join(', ');
    const description = `${dest.description} ${templesList ? `Explore top shrines like ${templesList}.` : ''} Best travel tips and customized taxi packages.`;
    const keywords = [
        `${dest.name.toLowerCase()} temple tour`,
        `${dest.name.toLowerCase()} pilgrimage guide`,
        `${dest.name.toLowerCase()} sightseeing packages`,
        `${dest.name.toLowerCase()} taxi service`,
        `${dest.name.toLowerCase()} cab booking`,
        ...(dest.temples || []).map((t: string) => t.toLowerCase()),
        `${dest.state.toLowerCase()} temple tours`,
        'south india pilgrimage packages',
    ];

    return {
        title,
        description,
        keywords,
        alternates: {
            canonical: `https://ramayantoursandtravels.com/destinations/${dest.id}`,
        },
        openGraph: {
            title,
            description,
            url: `https://ramayantoursandtravels.com/destinations/${dest.id}`,
            images: [
                {
                    url: dest.image,
                    alt: `${dest.name} Tour`,
                },
            ],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [dest.image],
        },
    };
}

export default function DestinationDetailPage({ params }: Props) {
    const rawId = params?.id || '';
    const dest = destinations.find((d) => d.id === rawId || d.id === decodeURIComponent(rawId));
    if (!dest) notFound();

    const allPkgs = [...taxiPackages, ...(packages as any[])];
    const relatedPackages = allPkgs.filter(
        (p) => (p.name || '').toLowerCase().includes(dest.name.toLowerCase()) || p.destination === dest.name
    );

    return <DestinationDetailClient dest={dest} relatedPackages={relatedPackages} />;
}
