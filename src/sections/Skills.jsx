import React from 'react'
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiTailwindcss, SiRedux } from 'react-icons/si'


const skills = [
    { name: 'HTML5', icon: <SiHtml5 size={28} className="text-orange-500" />, desc: 'Semantic markup & accessibility' },
    { name: 'CSS3', icon: <SiCss3 size={28} className="text-red-950" />, desc: 'Responsive layouts, Flexbox, Grid' },
    { name: 'JavaScript', icon: <SiJavascript size={28} className="text-yellow-500" />, desc: 'ES6+, DOM, async, fetch' },
    { name: 'React', icon: <SiReact size={28} className="text-sky-500" />, desc: 'Hooks, component patterns' },
    { name: 'Tailwind', icon: <SiTailwindcss size={28} className="text-cyan-500" />, desc: 'Utility-first styling' },
    { name: 'Redux', icon: <SiRedux size={28} className="text-violet-500" />, desc: 'Centralized app state (RTK)' },
]


export default function Skills() {
    return (
        <section id="skills" className="mt-16">
            <h3 className="text-2xl font-semibold">Skills</h3>
            <p className="mt-2 text-gray-600">Tools and technologies I use to build great interfaces.</p>


            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {skills.map(s => (
                    <div key={s.name} className="glass-card p-4 rounded-lg flex items-start gap-4">
                        <div className="w-12 h-12 flex items-center justify-center rounded-md bg-white border shadow-sm">{s.icon}</div>
                        <div>
                            <div className="font-semibold">{s.name}</div>
                            <div className="text-sm text-gray-500">{s.desc}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}