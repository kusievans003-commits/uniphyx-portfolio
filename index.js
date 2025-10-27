import Head from 'next/head';
import Image from 'next/image';
import gsap from 'gsap';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    gsap.from('.fade-up', { y: 30, opacity: 0, duration: 0.9, stagger: 0.06 });
  }, []);
  return (
    <>
      <Head>
        <title>Uniphyx | Kusi Evans</title>
        <meta name="description" content="Uniphyx by Kusi Evans - Graphic design portfolio" />
      </Head>
      <main className="min-h-screen bg-white text-black">
        <header className="max-w-6xl mx-auto p-8 flex justify-between items-center">
          <div className="text-2xl font-bold">Uniphyx</div>
          <nav className="space-x-4">
            <a href="#portfolio">Work</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="py-20 text-center fade-up">
          <h1 className="text-5xl font-bold mb-4">Crafting visuals that speak louder than words.</h1>
          <p className="mb-6 text-gray-600">Kusi Evans — Brand Identity • Logo • Posters • Social</p>
          <div className="space-x-4">
            <a href="#portfolio" className="px-6 py-3 rounded-full border">View My Work</a>
            <a href="#contact" className="px-6 py-3 rounded-full bg-[#00BFA6] text-white">Contact</a>
          </div>
        </section>

        <section id="portfolio" className="max-w-6xl mx-auto p-8 fade-up">
          <h2 className="text-3xl mb-6">Selected Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {['brand-identity','logo','poster','social-media','packaging'].map((img) => (
              <div key={img} className="rounded-xl overflow-hidden shadow">
                <img src={`/images/${img}.webp`} alt={img} className="w-full h-48 object-cover" loading="lazy" />
                <div className="p-4">
                  <h3 className="font-semibold">{img.replace('-', ' ')}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="max-w-4xl mx-auto p-8 fade-up">
          <h2 className="text-3xl mb-4">Services</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Brand Identity Design</li>
            <li>Logo Design</li>
            <li>Print & Poster Design</li>
            <li>Social Media Creatives</li>
            <li>Product Packaging</li>
          </ul>
        </section>

        <section id="contact" className="max-w-2xl mx-auto p-8 fade-up">
          <h2 className="text-3xl mb-4">Contact</h2>
          <form action={`mailto:kusievans003@gmail.com`} method="GET" className="space-y-4">
            <input name="name" placeholder="Your name" className="w-full p-3 border rounded" required />
            <input name="email" type="email" placeholder="Email" className="w-full p-3 border rounded" required />
            <textarea name="message" placeholder="Message" className="w-full p-3 border rounded" rows="5" required></textarea>
            <button className="px-6 py-3 bg-[#00BFA6] text-white rounded">Send Message</button>
          </form>
          <p className="mt-4 text-sm text-gray-600">Email: <a href="mailto:kusievans003@gmail.com" className="underline">kusievans003@gmail.com</a></p>
        </section>

        <footer className="py-8 text-center text-sm text-gray-500">
          © 2025 Uniphyx. All Rights Reserved.
        </footer>
      </main>
    </>
  )
}
