// @ts-nocheck
import { motion } from 'framer-motion';
import { useState } from 'react';

const locations = [
  { id: 1, x: 220, y: 150, name: "North America HQ", clients: "1,200+" }, // USA
  { id: 2, x: 480, y: 130, name: "European Hub", clients: "850+" },      // Europe
  { id: 3, x: 680, y: 180, name: "Asia Pacific", clients: "900+" },      // China/Asia
  { id: 4, x: 300, y: 350, name: "South America", clients: "300+" },     // Brazil
  { id: 5, x: 530, y: 280, name: "Middle East", clients: "450+" },       // Middle East
  { id: 6, x: 750, y: 380, name: "Oceania", clients: "150+" },           // Australia
];

export default function WorldMap() {
  const [activeLocation, setActiveLocation] = useState<number | null>(null);

  return (
    <section className="py-20 bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Global Client Base
          </motion.h2>
          <p className="text-blue-200 max-w-2xl mx-auto text-lg">
            Serving over 3,800 industrial partners across 6 continents.
          </p>
        </div>

        <div className="relative w-full aspect-[16/9] max-w-5xl mx-auto">
          {/* World Map SVG */}
          <svg
            viewBox="0 0 1000 500"
            className="w-full h-full fill-white/5 stroke-white/20"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Abstract representation of continents */}
            <path d="M150,50 Q250,50 280,150 T200,300 T150,400 T100,300 T50,150 T150,50 Z" /> {/* Americas */}
            <path d="M450,50 Q550,50 580,120 T550,200 T450,250 T400,150 Z" /> {/* Europe/Africa */}
            <path d="M650,50 Q850,50 900,150 T850,300 T700,250 T600,150 Z" /> {/* Asia */}
            <path d="M750,350 Q850,350 880,400 T800,450 T720,400 Z" /> {/* Australia */}
            
            {/* Connecting Lines Animation */}
            <motion.path
              d="M220,150 Q350,50 480,130"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            />
             <motion.path
              d="M480,130 Q580,100 680,180"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 2.5, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
            />
            
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Interactive Hotspots */}
          {locations.map((loc) => (
            <div
              key={loc.id}
              className="absolute"
              style={{ 
                left: `${(loc.x / 1000) * 100}%`, 
                top: `${(loc.y / 500) * 100}%` 
              }}
            >
              <motion.div
                className="relative"
                onHoverStart={() => setActiveLocation(loc.id)}
                onHoverEnd={() => setActiveLocation(null)}
              >
                {/* Pulse Effect */}
                <motion.div
                  animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -inset-2 bg-blue-500 rounded-full opacity-50"
                />
                {/* Dot */}
                <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg cursor-pointer relative z-10" />

                {/* Tooltip */}
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ 
                    opacity: activeLocation === loc.id ? 1 : 0,
                    y: activeLocation === loc.id ? -10 : 10,
                    scale: activeLocation === loc.id ? 1 : 0.8,
                    pointerEvents: activeLocation === loc.id ? 'auto' : 'none'
                  }}
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-white text-gray-900 px-4 py-2 rounded-lg shadow-xl min-w-[150px] text-center z-20"
                >
                  <div className="font-bold text-sm">{loc.name}</div>
                  <div className="text-blue-600 font-bold text-xs">{loc.clients} Clients</div>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-white"></div>
                </motion.div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
