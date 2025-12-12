import React from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Skills from './sections/Skills'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Footer from './components/Footer'


export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to from-white to-gray-50 text-gray-800">
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 md:px-8 lg:px-12">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}