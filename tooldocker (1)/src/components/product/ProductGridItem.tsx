import { useState } from 'react';
import { motion } from 'framer-motion';
import { IoAdd, IoRemove, IoCartOutline } from 'react-icons/io5';
import { Product, useCartStore } from '../../store/useCartStore';
import { Button } from '../ui/Button';

interface ProductGridItemProps {
  product: Product;
}

export default function ProductGridItem({ product }: ProductGridItemProps) {
  const { addItem } = useCartStore();
  const [qty, setQty] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addItem(product);
    }
    setQty(1); // Reset qty after adding
  };

  return (
    <motion.div
      className="group relative bg-white border border-gray-200 hover:border-black transition-colors duration-300 flex flex-col h-full"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 border-b border-gray-200">
        <motion.img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.4 }}
        />
        {!product.inStock && (
          <div className="absolute top-0 left-0 bg-black text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
            Out of Stock
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-2">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-widest border border-gray-200 px-2 py-1 rounded-sm">
            {product.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:underline decoration-1 underline-offset-4">
          {product.name}
        </h3>
        
        <div className="mt-auto pt-4 border-t border-gray-100 flex flex-col gap-4">
          <div className="flex justify-between items-center">
             <span className="text-xl font-bold text-black">${product.price.toFixed(2)}</span>
             <div className="flex items-center border border-gray-300 rounded-sm">
               <button 
                 onClick={() => setQty(Math.max(1, qty - 1))}
                 className="px-2 py-1 hover:bg-gray-100 text-gray-600 transition-colors"
                 disabled={!product.inStock}
               >
                 <IoRemove size={12} />
               </button>
               <span className="px-2 text-sm font-medium w-8 text-center">{qty}</span>
               <button 
                 onClick={() => setQty(qty + 1)}
                 className="px-2 py-1 hover:bg-gray-100 text-gray-600 transition-colors"
                 disabled={!product.inStock}
               >
                 <IoAdd size={12} />
               </button>
             </div>
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-full rounded-none bg-black text-white hover:bg-gray-800 flex items-center justify-center gap-2 py-3 uppercase tracking-wider text-sm font-bold"
          >
            <IoCartOutline size={18} /> Add to Cart
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
