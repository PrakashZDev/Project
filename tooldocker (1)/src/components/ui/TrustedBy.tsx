import { motion } from 'framer-motion';

const brands = [
  { name: 'Siemens', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Siemens-logo.svg/2560px-Siemens-logo.svg.png' },
  { name: 'General Electric', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/General_Electric_logo.svg/1200px-General_Electric_logo.svg.png' },
  { name: 'Caterpillar', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Caterpillar_logo.svg/2560px-Caterpillar_logo.svg.png' },
  { name: 'Bosch', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Bosch-logo.svg/2560px-Bosch-logo.svg.png' },
  { name: '3M', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/3M_wordmark.svg/2560px-3M_wordmark.svg.png' },
  { name: 'Honeywell', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Honeywell_logo.svg/2560px-Honeywell_logo.svg.png' },
];

export default function TrustedBy() {
  return (
    <section className="py-16 bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-lg font-bold text-gray-500 uppercase tracking-widest mb-10">
          Trusted by Industry Leaders Worldwide
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, idx) => (
            <motion.img
              key={idx}
              src={brand.logo}
              alt={brand.name}
              className="h-8 md:h-12 object-contain"
              whileHover={{ scale: 1.1, opacity: 1 }}
              initial={{ opacity: 0.6 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
