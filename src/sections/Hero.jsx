import React from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'


export default function Hero() {
    return (
        <section id="home" className="pt-12 pb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-red-950 font-semibold">Hello, I build beautiful web experiences</h2>
                    <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight text-amber-950">I'm Jumana P.
                        <br />Frontend Developer</h1>
                    <p className="mt-4 text-gray-600 max-w-xl">I design and build fast, accessible, and responsive interfaces using modern tools like React and Tailwind. I focus on clarity, polish and great UX.</p>


                    <div className="mt-6 flex gap-4">
                        <a href="#projects" className="px-5 py-2 rounded-md bg-red-950 text-white shadow hover:bg-red-900 transition">View Projects</a>
                        <a href="#contact" className="px-5 py-2 rounded-md border border-gray-200 hover:bg-gray-50 transition">Contact</a>
                    </div>


                    <div className="mt-6 flex items-center gap-4 text-red-950">
                        <a href="https://www.linkedin.com/in/jumana-p/" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
                        <a href="https://github.com/jumana2025" aria-label="GitHub"><FaGithub size={20} /></a>
                        <div className="text-sm">Based in India • Open to work</div>
                    </div>
                </div>


                <div className="relative flex items-center justify-center">
                    <div className="w-64 h-64 rounded-full bg-gradient-to from-pink-200 to-indigo-200 flex items-center justify-center shadow-lg">
                        <img src="/pic 1.jpeg" alt="profile" className="w-56 h-56 rounded-full object-cover border-4 border-red-900" />
                    </div>
                </div>
            </div>
        </section>
    )
}