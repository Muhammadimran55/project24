import Image from 'next/image'
import React from 'react'

const Home = () => {
  return (
    <main className="bg-white text-gray-900">
      {/* NAVBAR */}
      <header className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="text-2xl font-bold text-indigo-600">WebStudio</div>
        <nav className="space-x-6 text-sm font-medium text-gray-600 hidden md:block">
          <a href="/" className="hover:text-indigo-600">Home</a>
          <a href="/about" className="hover:text-indigo-600">About</a>
          <a href="/contact" className="hover:text-indigo-600">Contact</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="min-h-[80vh] flex items-center px-6 py-16 md:py-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Design. Build. Grow.
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              We create high-performance, visually stunning websites using modern technologies like Next.js and Tailwind CSS.
            </p>
            <a
              href="/contact"
              className="inline-block px-6 py-3 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition"
            >
              Get in Touch
            </a>
          </div>

          {/* Image or Mockup */}
          <div className="relative w-full h-64 md:h-96">
            <Image
              src="/watch.jpg"
              alt="Modern UI Design"
              layout="fill"
              objectFit="cover"
              className="rounded-lg shadow-lg"
              priority
            />
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
