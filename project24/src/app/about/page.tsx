import React from 'react'

const About = () => {
  return (
    <main className="bg-white text-gray-900 px-6 py-20">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>
        <p className="text-gray-600 text-lg mb-12">
          We're a small, passionate team focused on building fast, beautiful, and scalable digital products using modern tools like Next.js, TypeScript, and Tailwind CSS.
        </p>

        {/* Team Section */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12 mt-16">
          <div>
            <img
              src="/agency.webp"
              alt="Team Member"
              className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-semibold">Doctor</h3>
            <p className="text-gray-500">Doctor Team</p>
          </div>
          <div> 
            <img
              src="/health.webp"
              alt="Team Member"
              className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-semibold">Our Products</h3>
            <p className="text-gray-500">UI/Product</p>
          </div>
          <div>
            <img
              src="/product.webp"
              alt="Team Member"
              className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-semibold">Fatima Raza</h3>
            <p className="text-gray-500">Full Stack Engineer</p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default About
