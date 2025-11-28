import React from 'react'

const Fotter = () => {
  return (<>
  <footer className="bg-gray-900 text-white py-12">
  <div className="w-11/12 md:w-4/5 mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
    {/* Branding */}
    <div>
      <h2 className="text-2xl font-bold mb-4">DevOps Academy</h2>
      <p className="text-gray-400">© 2025 All Rights Reserved</p>
    </div>

    {/* Navigation Links */}
    <div>
      <h3 className="font-bold mb-4">Quick Links</h3>
      <ul className="space-y-2 text-gray-400">
        <li><a href="/" className="hover:text-white">Home</a></li>
        <li><a href="/courses" className="hover:text-white">Courses</a></li>
        <li><a href="/about" className="hover:text-white">About Us</a></li>
        <li><a href="/contact" className="hover:text-white">Contact</a></li>
      </ul>
    </div>

    {/* Social / Contact */}
    <div>
      <h3 className="font-bold mb-4">Follow Us</h3>
      <div className="flex gap-4 text-gray-400">
        <a href="#" className="hover:text-white">LinkedIn</a>
        <a href="#" className="hover:text-white">Twitter</a>
        <a href="#" className="hover:text-white">YouTube</a>
        <a href="#" className="hover:text-white">GitHub</a>
      </div>
      <p className="mt-4 text-gray-400">support@devopsacademy.com</p>
    </div>
  </div>
</footer>


   
    </>
  )
}

export default Fotter
