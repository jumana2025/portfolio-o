import React from 'react';
import { Link } from 'react-scroll';

export default function Navbar() {
    return (
        <header className="sticky top-0 z-40 bg-white/60 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to from-red-950 to-pink-400 flex items-center justify-center text-red-950 font-bold">JP</div>
                    <div>
                        <div className="text-sm font-semibold">Jumana P.</div>
                        <div className="text-xs text-red-950">Frontend Developer</div>
                    </div>
                </div>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
                    <Link to="home" smooth offset={-80} className="cursor-pointer hover:text-red-950">Home</Link>
                    <Link to="skills" smooth offset={-80} className="cursor-pointer hover:text-red-950">Skills</Link>
                    <Link to="projects" smooth offset={-80} className="cursor-pointer hover:text-red-950">Projects</Link>
                    <Link to="contact" smooth offset={-80} className="cursor-pointer hover:text-red-950">Contact</Link>
                </nav>

                <div className="flex items-center gap-3">
                    <a href="/resume.pdf" className="hidden md:inline-block px-4 py-2 rounded-md border border-gray-200 text-sm hover:bg-gray-50">Resume</a>
                    <a href="mailto:you@example.com" className="px-3 py-2 rounded-md bg-red-950 text-white text-sm hover:bg-red-950">Hire me</a>
                </div>
            </div>
        </header>
    );
}
