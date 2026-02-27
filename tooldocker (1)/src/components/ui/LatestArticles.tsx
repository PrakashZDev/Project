import { Link } from 'react-router-dom';
import { IoArrowForward } from 'react-icons/io5';

const articles = [
  {
    id: 1,
    title: 'The Future of Sustainable Steel Production',
    excerpt: 'How new technologies are reducing the carbon footprint of heavy industry.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800',
    date: 'Oct 12, 2025',
    category: 'Innovation'
  },
  {
    id: 2,
    title: 'Optimizing Supply Chains for 2026',
    excerpt: 'Key strategies for resilience in a volatile global market.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    date: 'Sep 28, 2025',
    category: 'Logistics'
  },
  {
    id: 3,
    title: 'Top 5 Heavy-Duty Tools for Construction',
    excerpt: 'A comprehensive review of the most durable equipment on the market.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
    date: 'Sep 15, 2025',
    category: 'Reviews'
  }
];

export default function LatestArticles() {
  return (
    <section className="py-24 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-primary uppercase tracking-tight mb-2">Latest Insights</h2>
            <p className="text-gray-500 font-mono text-sm font-bold">INDUSTRY NEWS & TRENDS</p>
          </div>
          <Link to="/blog" className="hidden sm:flex items-center text-primary font-bold uppercase tracking-wider hover:underline underline-offset-4">
            View All Articles <IoArrowForward className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div key={article.id} className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-[4/3] mb-6 bg-gray-100 border border-gray-200">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                  {article.category}
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500 font-mono mb-3">
                <span>{article.date}</span>
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <span>5 min read</span>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 leading-tight group-hover:text-accent transition-colors">
                {article.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {article.excerpt}
              </p>
              <span className="inline-flex items-center text-primary font-bold text-sm uppercase tracking-wider group-hover:underline underline-offset-4">
                Read More <IoArrowForward className="ml-2" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
