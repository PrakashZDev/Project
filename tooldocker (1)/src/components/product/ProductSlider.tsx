import { useRef, useState, useEffect } from 'react';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import { Product } from '../../store/useCartStore';
import ProductGridItem from './ProductGridItem';

interface ProductSliderProps {
  products: Product[];
}

export default function ProductSlider({ products }: ProductSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = containerRef.current.clientWidth * 0.8;
      containerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative">
      {/* Controls positioned at the top right, aligned with section header usually */}
      <div className="absolute -top-20 right-0 flex gap-2 z-10">
        <button
          onClick={() => scroll('left')}
          disabled={!canScrollLeft}
          className={`p-3 border border-gray-200 bg-white transition-all duration-300 ${
            canScrollLeft 
              ? 'hover:bg-[#0A1F44] hover:text-white text-[#0A1F44] shadow-sm' 
              : 'text-gray-300 cursor-not-allowed opacity-50'
          }`}
          aria-label="Scroll left"
        >
          <IoChevronBack size={20} />
        </button>
        <button
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          className={`p-3 border border-gray-200 bg-white transition-all duration-300 ${
            canScrollRight 
              ? 'hover:bg-[#0A1F44] hover:text-white text-[#0A1F44] shadow-sm' 
              : 'text-gray-300 cursor-not-allowed opacity-50'
          }`}
          aria-label="Scroll right"
        >
          <IoChevronForward size={20} />
        </button>
      </div>

      {/* Slider Container */}
      <div
        ref={containerRef}
        onScroll={checkScroll}
        className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product, idx) => (
          <div 
            key={`${product.id}-${idx}`} 
            className="min-w-[280px] md:min-w-[320px] flex-shrink-0 snap-start h-full"
          >
            <ProductGridItem product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
