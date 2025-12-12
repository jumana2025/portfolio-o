import React, { useState } from 'react'


export default function Contact() {
    const [sent, setSent] = useState(false)


    return (
        <section id="contact" className="mt-16 pb-12">
            <h3 className="text-2xl font-semibold text-amber-950">Get in touch</h3>
            <p className="mt-2 text-red-950">Interested in working together? Send me a message.</p>


            <div className="mt-6 max-w-2xl">
                {sent ? (
                    <div className="p-6 rounded-lg glass-card">Thanks — I will get back to you shortly!</div>
                ) : (
                    <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="grid grid-cols-1 gap-4">
                        <input required placeholder="Your name" className="p-3 border rounded-md" />
                        <input required type="email" placeholder="Email" className="p-3 border rounded-md" />
                        <textarea placeholder="Message" className="p-3 border rounded-md h-32" />
                        <div className="flex items-center gap-4">
                            <button className="px-5 py-2 bg-red-950 text-white rounded-md">Send Message</button>
                            <div className="text-sm text-gray-500">or email: <a href="mailto:example@gmail.com" className="text-red-950">you@example.com</a></div>
                        </div>
                    </form>
                )}
            </div>
        </section>
    )
}