import React from 'react'

const projects = [
    {
        title: 'E‑commerce UI',
        desc: 'Product listing, cart UX, filters, responsive.',
        tech: ['React', 'Tailwind', 'Redux'],
        img: '/project.png',
        link: 'https://github.com/jumana2025/project'
    },
    {
        title: 'personal portfolio',
        desc: 'Marketing page with animations and modular layout.',
        tech: ['HTML', 'CSS', 'JS'],
        img: '/portfolio.png',
        link: 'https://github.com/jumana2025/personal-portfolio'
    },
]

export default function Projects() {
    return (
        <section id="projects" className="mt-16">
            <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">Selected Projects</h3>
                <a
                    href="https://github.com/jumana2025"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-red-900"
                >
                    View all
                </a>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map(p => (
                    <a
                        key={p.title}
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl overflow-hidden border border-red-950 bg-white shadow-sm 
                                   hover:shadow-lg hover:scale-105 hover:-translate-y-1 
                                   transition-transform duration-300 ease-in-out block"
                    >
                        <div className="h-40 bg-gray-100 flex items-center justify-center">
                            <img src={p.img} alt={p.title} className="object-contain h-32" />
                        </div>
                        <div className="p-4">
                            <h4 className="font-semibold">{p.title}</h4>
                            <p className="mt-2 text-sm text-gray-500">{p.desc}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {p.tech.map(t => (
                                    <span key={t} className="text-xs px-2 py-1 bg-gray-50 border border-gray-100 rounded">{t}</span>
                                ))}
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    )
}
