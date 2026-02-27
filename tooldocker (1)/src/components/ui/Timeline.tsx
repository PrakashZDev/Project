// @ts-nocheck
import { motion } from 'framer-motion';

const milestones = [
  {
    year: '1995',
    title: 'The Foundation',
    description: 'ToolDocker was established in a small garage in Pittsburgh with a vision to supply high-quality steel to local contractors.',
  },
  {
    year: '2005',
    title: 'Expansion to Heavy Machinery',
    description: 'We expanded our inventory to include heavy machinery parts and industrial tools, becoming a one-stop shop for manufacturers.',
  },
  {
    year: '2012',
    title: 'Going Global',
    description: 'Opened our first international distribution center in Rotterdam, allowing us to serve clients across Europe.',
  },
  {
    year: '2020',
    title: 'Digital Transformation',
    description: 'Launched our advanced e-commerce platform, bringing industrial procurement into the digital age with AI-driven logistics.',
  },
  {
    year: '2025',
    title: 'Sustainable Future',
    description: 'Committed to 100% carbon-neutral shipping and sourcing sustainable steel materials for a greener planet.',
  },
];

export default function Timeline() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-secondary mb-4"
          >
            Our Journey
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            className="h-1 bg-primary mx-auto rounded-full"
          />
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200 hidden md:block" />

          <div className="space-y-12">
            {milestones.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-between ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="w-full md:w-5/12" />
                
                <div className="z-10 flex items-center justify-center w-12 h-12 bg-primary rounded-full shadow-lg border-4 border-white mb-4 md:mb-0">
                  <div className="w-3 h-3 bg-white rounded-full" />
                </div>
                
                <div className="w-full md:w-5/12 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <span className="text-primary font-bold text-xl block mb-2">{item.year}</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
