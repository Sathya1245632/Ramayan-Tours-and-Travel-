'use client';

import { useEffect } from 'react';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Global Error caught:', error);
    }, [error]);

    return (
        <html lang="en">
            <body className="bg-gray-950 text-white flex items-center justify-center min-h-screen p-4">
                <div className="max-w-md w-full text-center space-y-4 bg-gray-900 p-8 rounded-2xl border border-white/10">
                    <h2 className="text-2xl font-bold text-white font-poppins">Something went wrong</h2>
                    <p className="text-gray-400 text-sm">A global application error occurred. Please try again.</p>
                    <button
                        onClick={() => reset()}
                        className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold rounded-full text-sm"
                    >
                        Try Again
                    </button>
                </div>
            </body>
        </html>
    );
}
