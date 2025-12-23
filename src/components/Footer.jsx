import React from 'react'


export default function Footer() {
    return (
        <footer className="mt-20 py-8">
            <div className="max-w-5xl mx-auto px-6 text-center text-sm text-red-950">
                © {new Date().getFullYear()} Jumana P. • Built with React + Vite
            </div>
        </footer>
    )
} 