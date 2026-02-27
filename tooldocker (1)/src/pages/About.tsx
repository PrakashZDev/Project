import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-secondary sm:text-5xl md:text-6xl">
            About ToolDocker
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Building the foundation of industry since 1995.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Our Mission
              </h2>
              <p className="mt-4 text-lg text-gray-500 leading-relaxed">
                At ToolDocker, we are dedicated to providing the highest quality industrial materials and tools to professionals worldwide. We believe that great projects start with great components.
              </p>
              <p className="mt-4 text-lg text-gray-500 leading-relaxed">
                Our supply chain is optimized for speed and reliability, ensuring that your projects never face downtime due to material shortages. From raw steel to precision CNC parts, we have it all.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1000"
                alt="Factory floor"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
