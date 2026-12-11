import type { Metadata } from 'next';
import { blogPosts } from '@/lib/data';
import BlogListClient from './BlogListClient';

export const metadata: Metadata = {
    title: 'Sacred Travel Stories & Temple Guides | Ramayan Tours & Travels',
    description:
        'Explore comprehensive pilgrimage travel guides, temple darshan timings, Rameshwaram travel tips, and Navagraha circuit itineraries.',
    keywords: [
        'rameshwaram travel blog',
        'rameshwaram temple guide',
        'navagraha temple circuit guide',
        'dhanushkodi travel guide',
        'south india pilgrimage guides',
        'ramayan tours travel stories',
    ],
    alternates: {
        canonical: 'https://ramayantoursandtravels.com/blog',
    },
    openGraph: {
        title: 'Sacred Travel Stories & Temple Guides | Ramayan Tours & Travels',
        description:
            'Explore comprehensive pilgrimage travel guides, temple darshan timings, Rameshwaram travel tips, and sacred travel advice.',
        url: 'https://ramayantoursandtravels.com/blog',
        type: 'website',
    },
};

export default function BlogPage() {
    return <BlogListClient posts={blogPosts} />;
}
