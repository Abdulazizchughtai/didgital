import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
              <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2">
        
              <img
                src="/DMS.jpg"
                alt="DMS Logo"
                className="w-10 h-10 rounded-lg shadow-md hover:scale-110 transition-transform duration-300"
              />
              
              <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-transparent bg-clip-text tracking-wide hover:scale-105 transition-transform duration-300 mb-4">
                Digital Marketing Services
              </span>
            </Link>
          </div>
            <p className="text-gray-300 mb-4 max-w-md">
              We help businesses grow their digital presence with cutting-edge marketing strategies, 
              creative design, and data-driven solutions that deliver real results.
            </p>
           <div className="flex space-x-4">
  {/* Instagram */}
  <a href="https://www.instagram.com/digitalmarketing.servicesss?igsh=MXVwNmMwZzBwMzcwNg==" target="_blank" rel="noopener noreferrer" 
     className="text-gray-400 hover:text-white transition-colors duration-200">
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 
      5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 
      7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 
      4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 
      1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.75-.88a1.13 1.13 0 1 1-2.25 
      0 1.13 1.13 0 0 1 2.25 0z"/>
    </svg>
  </a>

  {/* Facebook */}
  <a href="https://www.facebook.com/DigitalMarketingServices.pk?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer" 
     className="text-gray-400 hover:text-white transition-colors duration-200">
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22.675 0h-21.35C.597 0 0 .597 
      0 1.326v21.348C0 23.403.597 24 1.325 
      24h11.495v-9.294H9.692V11.01h3.128V8.413c0-3.1 
      1.893-4.788 4.659-4.788 1.325 
      0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 
      0-1.796.715-1.796 1.763v2.312h3.587l-.467 
      3.696h-3.12V24h6.116C23.403 24 24 23.403 24 
      22.674V1.326C24 .597 23.403 0 22.675 0z"/>
    </svg>
  </a>

  {/* LinkedIn */}
  <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" 
     className="text-gray-400 hover:text-white transition-colors duration-200">
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 
      0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 
      1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 
      4.267 5.455v6.286zM5.337 7.433c-1.144 
      0-2.063-.926-2.063-2.065 0-1.138.92-2.063 
      2.063-2.063 1.14 0 2.064.925 
      2.064 2.063 0 1.139-.925 2.065-2.064 
      2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 
      0H1.771C.792 0 0 .774 0 1.729v20.542C0 
      23.227.792 24 1.771 24h20.451C23.2 24 24 
      23.227 24 22.271V1.729C24 .774 23.2 0 
      22.222 0h.003z"/>
    </svg>
  </a>
</div>

          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors duration-200">Digital Marketing</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors duration-200">SEO Optimization</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors duration-200">Social Media</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors duration-200">Web Design</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-200">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">Contact</Link></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Blog</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 DigitalPro. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
