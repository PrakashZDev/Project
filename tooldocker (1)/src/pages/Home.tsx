// @ts-nocheck
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IoArrowForward, IoStatsChart, IoGlobe, IoTime } from 'react-icons/io5';
import { products, categories } from '../lib/data';
import ProductGridItem from '../components/product/ProductGridItem';
import { Button } from '../components/ui/Button';
import Timeline from '../components/ui/Timeline';
import WorldMap from '../components/ui/WorldMap';
import LatestArticles from '../components/ui/LatestArticles';

export default function Home() {
  // Categorize products for different sections
  // Duplicating products to fill more columns for demo purposes
  const newArrivals = [...products.slice(0, 4), ...products.slice(0, 4)]; 
  const bestSellers = [...products.slice(2, 6), ...products.slice(2, 6)];
  const heavyDuty = [...products.filter(p => p.category === 'Steel Sections' || p.category === 'Machine Parts').slice(0, 4), ...products.filter(p => p.category === 'Steel Sections' || p.category === 'Machine Parts').slice(0, 4)];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section - Video Only */}
      <section className="relative h-[80vh] min-h-[500px] w-full overflow-hidden bg-black">
        {/* Desktop Image - Place your image at public/images/hero-desktop.jpg */}
        <img
          src="/images/hero-desktop.jpg"
          alt="Industrial Worker"
          className="hidden md:block absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            // Fallback if local image is missing
            e.currentTarget.src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop";
          }}
        />

        {/* Mobile Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="block md:hidden absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://videos.pexels.com/video-files/5161379/5161379-uhd_2160_3840_25fps.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay for slight darkening if needed */}
        <div className="absolute inset-0 bg-black/20"></div>
      </section>

      {/* Hero Content - Moved Below Video */}
      <section className="bg-[#0A1F44] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl border-l-8 border-blue-500 pl-8"
          >
            <span className="block text-sm font-bold tracking-[0.2em] uppercase mb-4 text-blue-300">
              Est. 1995 • Global Industrial Leader
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-none tracking-tighter">
              ENGINEERING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                EXCELLENCE
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-xl leading-relaxed font-medium">
              The world's most trusted source for premium steel, heavy machinery, and industrial-grade tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/shop">
                <Button className="rounded-none bg-blue-600 text-white hover:bg-blue-700 px-10 py-4 text-lg font-bold uppercase tracking-wider border border-blue-600">
                  Shop Catalog
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" className="rounded-none border-white text-white hover:bg-white hover:text-[#0A1F44] px-10 py-4 text-lg font-bold uppercase tracking-wider">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 1: New Arrivals - 4 Columns Grid */}
      <section className="py-24 border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12 border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-4xl font-extrabold text-[#0A1F44] uppercase tracking-tight mb-2">New Arrivals</h2>
              <p className="text-gray-500 font-mono text-sm font-bold">LATEST INDUSTRIAL EQUIPMENT</p>
            </div>
            <Link to="/shop" className="hidden sm:flex items-center text-[#0A1F44] font-bold uppercase tracking-wider hover:underline underline-offset-4">
              View All <IoArrowForward className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-0 border-t border-l border-gray-200">
            {newArrivals.map((product, idx) => (
              <ProductGridItem key={`${product.id}-${idx}`} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Minimalist Grid */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
            {[
              { icon: IoStatsChart, title: "Precision Engineering", desc: "Micron-level tolerances." },
              { icon: IoGlobe, title: "Global Logistics", desc: "Shipping to 50+ countries." },
              { icon: IoTime, title: "24/7 Support", desc: "Round-the-clock assistance." }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-12 hover:bg-blue-50 transition-colors text-center group">
                <feature.icon className="w-12 h-12 mx-auto mb-6 text-[#0A1F44] group-hover:scale-110 transition-transform duration-300 group-hover:text-blue-600" />
                <h3 className="text-xl font-extrabold text-[#0A1F44] uppercase tracking-wide mb-2">{feature.title}</h3>
                <p className="text-gray-500 font-mono text-sm font-bold">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Best Sellers - 4 Columns Grid */}
      <section className="py-24 border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12 border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-4xl font-extrabold text-[#0A1F44] uppercase tracking-tight mb-2">Best Sellers</h2>
              <p className="text-gray-500 font-mono text-sm font-bold">TRUSTED BY PROFESSIONALS</p>
            </div>
            <Link to="/shop" className="hidden sm:flex items-center text-[#0A1F44] font-bold uppercase tracking-wider hover:underline underline-offset-4">
              View All <IoArrowForward className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-0 border-t border-l border-gray-200">
            {bestSellers.map((product, idx) => (
              <ProductGridItem key={`${product.id}-${idx}`} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <Timeline />

      {/* Section 3: Heavy Duty - 4 Columns Grid */}
      <section className="py-24 bg-gray-50 border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12 border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-4xl font-extrabold text-[#0A1F44] uppercase tracking-tight mb-2">Heavy Duty</h2>
              <p className="text-gray-500 font-mono text-sm font-bold">BUILT FOR EXTREME CONDITIONS</p>
            </div>
            <Link to="/shop" className="hidden sm:flex items-center text-[#0A1F44] font-bold uppercase tracking-wider hover:underline underline-offset-4">
              View All <IoArrowForward className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-0 border-t border-l border-gray-200 bg-white">
            {heavyDuty.map((product, idx) => (
              <ProductGridItem key={`${product.id}-${idx}`} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* World Map Section */}
      <WorldMap />

      {/* Latest Articles Section */}
      <LatestArticles />

      {/* CTA Section - Navy Blue */}
      <section className="py-32 bg-[#0A1F44] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tighter">
            READY TO BUILD?
          </h2>
          <p className="text-xl text-blue-200 mb-12 max-w-2xl mx-auto font-medium">
            Join the network of 5,000+ industrial partners relying on ToolDocker for precision and speed.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/shop">
              <Button className="rounded-none bg-blue-600 text-white hover:bg-blue-500 px-12 py-5 text-lg font-bold uppercase tracking-widest border border-blue-600 shadow-lg shadow-blue-900/50">
                Start Ordering
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="rounded-none border-white text-white hover:bg-white hover:text-[#0A1F44] px-12 py-5 text-lg font-bold uppercase tracking-widest">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
