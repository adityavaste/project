import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const page = () => {
  return (
    <>
    

   <section className="max-w-3xl mx-auto text-center py-12 px-4 mt-10">
  <h1 className="text-5xl font-extrabold text-blue-400 mb-6">
    About Our Journey
  </h1>
  <p className="text-lg text-gray-700 leading-relaxed">
    Our journey began with a simple vision — to build meaningful digital
    solutions that truly make an impact. What started as a small idea soon
    transformed into a passionate mission to innovate, inspire, and deliver
    excellence through technology.
  </p>
  <p className="text-lg text-gray-700 leading-relaxed mt-4">
    Over the years, we’ve evolved into a team driven by creativity,
    collaboration, and a shared goal — to push boundaries and craft solutions
    that empower people and businesses to achieve more.
  </p>
</section>

<div className="bg-gradient-to-r from-blue-100 via-white to-blue-50 py-16 px-8 flex flex-col md:flex-row items-center justify-around rounded-2xl shadow-lg w-full">
  <Image
    src="/founder.jpeg"
    alt="Founder - Aditya Vaste"
    width={350}
    height={350}
    className="rounded-full shadow-2xl object-cover mb-8 md:mb-0 transition-transform hover:scale-105 duration-500"
  />

  <div className="md:w-1/2 text-center md:justify-between">
    <h2 className="text-3xl font-bold text-blue-700 mb-4  ">Our Founder</h2>
    <p className="text-gray-700 text-lg leading-relaxed ">
      <strong>Aditya Vaste</strong> envisioned a place where technology meets creativity. 
      With a strong background in full-stack development and cloud infrastructure, 
      Aditya founded this project to simplify modern app deployment and automation. 
      His goal has always been to build solutions that not only work — but inspire.
    </p>
  </div>
</div>


    </>
  )
}

export default page
