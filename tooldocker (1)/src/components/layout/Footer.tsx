// @ts-nocheck
import { Link } from 'react-router-dom';
import { IoLogoFacebook, IoLogoTwitter, IoLogoLinkedin, IoLogoInstagram } from 'react-icons/io5';

export default function Footer() {
  return (
    <footer className="bg-white text-black pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-black rounded-md flex items-center justify-center text-white font-bold text-lg">
                T
              </div>
              <span className="font-bold text-xl tracking-tight text-black">
                Tool<span className="text-blue-600">Docker</span>
              </span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">
              Your premium source for industrial-grade steel, precision tools, and heavy machinery parts. Built for professionals, by professionals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-black transition-colors">
                <IoLogoFacebook size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-black transition-colors">
                <IoLogoTwitter size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-black transition-colors">
                <IoLogoLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-500 hover:text-black transition-colors">
                <IoLogoInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-black uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-600 font-medium">
              <li><Link to="/" className="hover:text-black transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-black transition-colors">Shop All Products</Link></li>
              <li><Link to="/about" className="hover:text-black transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-black transition-colors">Contact Support</Link></li>
              <li><Link to="/blog" className="hover:text-black transition-colors">Industrial Blog</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-black uppercase tracking-wider">Categories</h3>
            <ul className="space-y-3 text-sm text-gray-600 font-medium">
              <li><Link to="/shop?category=steel" className="hover:text-black transition-colors">Steel Sections</Link></li>
              <li><Link to="/shop?category=tools" className="hover:text-black transition-colors">Industrial Tools</Link></li>
              <li><Link to="/shop?category=parts" className="hover:text-black transition-colors">Machine Spare Parts</Link></li>
              <li><Link to="/shop?category=mechanical" className="hover:text-black transition-colors">Mechanical Components</Link></li>
              <li><Link to="/shop?category=bulk" className="hover:text-black transition-colors">Bulk Orders</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-black uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-600 font-medium">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">📍</span>
                <span>123 Industrial Park Blvd,<br />Steel City, PA 15000</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-600">📞</span>
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-600">✉️</span>
                <span>sales@tooldocker.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-medium">
          <p>&copy; {new Date().getFullYear()} ToolDocker Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-black transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
