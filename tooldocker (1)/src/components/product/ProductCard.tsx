// @ts-nocheck
import { useState } from 'react';
import { motion } from 'framer-motion';
import { IoStar, IoCart, IoEyeOutline } from 'react-icons/io5';
import { Product } from '../../store/useCartStore';
import { useCartStore } from '../../store/useCartStore';
import { Button } from '../ui/Button';
import Modal from '../ui/Modal';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const [isHovered, setIsHovered] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  return (
    <>
      <motion.div
        className="group relative bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.1)' }}
        transition={{ duration: 0.2 }}
      >
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <motion.img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}
          />
          
          {/* Quick View Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <Button
              variant="secondary"
              size="sm"
              className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
              onClick={() => setIsQuickViewOpen(true)}
            >
              <IoEyeOutline className="mr-2" /> Quick View
            </Button>
          </motion.div>

          {!product.inStock && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              OUT OF STOCK
            </div>
          )}
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <div className="mb-2">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              {product.category}
            </span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">
            {product.name}
          </h3>
          
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400 text-sm">
              {[...Array(5)].map((_, i) => (
                <IoStar key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'} />
              ))}
            </div>
            <span className="ml-2 text-xs text-gray-500">({product.rating})</span>
          </div>

          <div className="mt-auto flex items-center justify-between">
            <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
            <Button
              size="sm"
              onClick={() => addItem(product)}
              disabled={!product.inStock}
              className="rounded-full w-10 h-10 p-0 flex items-center justify-center"
            >
              <IoCart size={20} />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Quick View Modal */}
      <Modal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        title="Quick View"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h2>
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400 text-sm">
                {[...Array(5)].map((_, i) => (
                  <IoStar key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'} />
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-500">{product.rating} stars</span>
            </div>
            <p className="text-3xl font-bold text-primary mb-6">${product.price.toFixed(2)}</p>
            
            <div className="prose prose-sm text-gray-500 mb-8">
              <p>{product.description}</p>
              <ul className="mt-4 space-y-1 list-disc list-inside">
                <li>Brand: {product.brand}</li>
                <li>Category: {product.category}</li>
                <li>Stock: {product.inStock ? 'In Stock' : 'Out of Stock'}</li>
              </ul>
            </div>

            <div className="mt-auto flex gap-4">
              <Button
                className="flex-1"
                onClick={() => {
                  addItem(product);
                  setIsQuickViewOpen(false);
                }}
                disabled={!product.inStock}
              >
                Add to Cart
              </Button>
              <Button variant="outline" onClick={() => setIsQuickViewOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
