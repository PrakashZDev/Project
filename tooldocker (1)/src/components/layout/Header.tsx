// @ts-nocheck
import { useState, Fragment, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Popover, Transition, Dialog } from '@headlessui/react';
import { IoSearch, IoCartOutline, IoPersonOutline, IoHeartOutline, IoMenu, IoClose, IoChevronDown, IoChevronForward } from 'react-icons/io5';
import { useCartStore } from '../../store/useCartStore';
import { AnimatePresence, motion } from 'framer-motion';
import { categories } from '../../lib/data';

export default function Header() {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const { toggleCart, items } = useCartStore();
  const location = useLocation();
  
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Header style based on scroll and page
  const headerClass = `fixed top-0 w-full z-50 transition-all duration-300 ${
    isScrolled || !isHomePage 
      ? 'bg-white shadow-md text-gray-900 py-2' 
      : 'bg-transparent text-white py-4'
  }`;

  const textColorClass = isScrolled || !isHomePage ? 'text-gray-700 hover:text-primary' : 'text-white/90 hover:text-white';
  const logoColorClass = isScrolled || !isHomePage ? 'text-secondary' : 'text-white';
  const iconColorClass = isScrolled || !isHomePage ? 'text-gray-600 hover:text-primary' : 'text-white/90 hover:text-white';
  const searchBgClass = isScrolled || !isHomePage ? 'bg-gray-50 border-gray-300' : 'bg-white/10 border-white/20 text-white placeholder-white/70';

  const toggleCategory = (categoryName: string) => {
    setExpandedCategory(expandedCategory === categoryName ? null : categoryName);
  };

  return (
    <header className={headerClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile Menu Button (Left) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className={`p-2 -ml-2 transition-colors rounded-md hover:bg-white/10 ${iconColorClass}`}
              aria-label="Open menu"
            >
              <IoMenu className="h-7 w-7" />
            </button>
          </div>

          {/* Logo (Center on mobile, Left on desktop) */}
          <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
            <Link to="/" className="group flex items-center gap-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg transition-all ${isScrolled || !isHomePage ? 'bg-gradient-to-br from-primary to-red-800 text-white' : 'bg-white text-primary'}`}>
                T
              </div>
              <span className={`font-bold text-2xl tracking-tight transition-colors ${logoColorClass}`}>
                Tool<span className={isScrolled || !isHomePage ? 'text-primary' : 'text-white'}>Docker</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation & Mega Menu */}
          <nav className="hidden md:flex space-x-8 items-center ml-8">
            <Popover className="relative">
              {({ open }) => (
                <>
                  <Popover.Button
                    className={`
                      ${open ? 'text-primary' : textColorClass}
                      group inline-flex items-center text-base font-medium focus:outline-none transition-colors
                    `}
                  >
                    <span>Products</span>
                    <IoChevronDown
                      className={`ml-1 h-4 w-4 transition duration-150 ease-in-out ${open ? 'text-primary rotate-180' : 'text-opacity-70'}`}
                      aria-hidden="true"
                    />
                  </Popover.Button>

                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="opacity-0 translate-y-1"
                    enterTo="opacity-100 translate-y-0"
                    leave="transition ease-in duration-150"
                    leaveFrom="opacity-100 translate-y-0"
                    leaveTo="opacity-0 translate-y-1"
                  >
                    <Popover.Panel className="absolute left-1/2 z-10 mt-3 w-screen max-w-md -translate-x-1/2 transform px-2 sm:px-0 lg:max-w-3xl">
                      <div className="overflow-hidden rounded-lg shadow-lg ring-1 ring-black ring-opacity-5">
                        <div className="relative grid gap-6 bg-white px-5 py-6 sm:gap-8 sm:p-8 lg:grid-cols-2">
                          {categories.map((item) => (
                            <Link
                              key={item.name}
                              to={`/shop?category=${item.name.toLowerCase()}`}
                              className="-m-3 flex items-start rounded-lg p-3 hover:bg-gray-50 transition-colors group"
                            >
                              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors text-xl">
                                {item.icon}
                              </div>
                              <div className="ml-4">
                                <p className="text-base font-medium text-gray-900 group-hover:text-primary transition-colors">
                                  {item.name}
                                </p>
                                <p className="mt-1 text-sm text-gray-500">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </Popover.Panel>
                  </Transition>
                </>
              )}
            </Popover>

            <Link to="/shop" className={`text-base font-medium transition-colors ${textColorClass}`}>
              Shop
            </Link>
            <Link to="/about" className={`text-base font-medium transition-colors ${textColorClass}`}>
              About
            </Link>
            <Link to="/contact" className={`text-base font-medium transition-colors ${textColorClass}`}>
              Contact
            </Link>
          </nav>

          {/* Search Bar (Desktop) */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className={`relative w-full transition-all duration-300 ${isSearchFocused ? 'scale-105' : ''}`}>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <IoSearch className={`h-5 w-5 ${isSearchFocused ? 'text-primary' : (isScrolled || !isHomePage ? 'text-gray-400' : 'text-white/70')}`} />
              </div>
              <input
                type="text"
                className={`
                  block w-full pl-10 pr-3 py-2 border rounded-full leading-5 focus:outline-none transition-all duration-300
                  ${searchBgClass}
                  ${isSearchFocused ? 'bg-white border-primary ring-2 ring-primary/20 shadow-lg text-gray-900' : ''}
                `}
                placeholder="Search tools, steel, parts..."
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
              />
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className={`hidden sm:block p-2 transition-colors rounded-full hover:bg-white/10 ${iconColorClass}`}>
              <IoPersonOutline className="h-6 w-6" />
            </button>
            <button className={`hidden sm:block p-2 transition-colors rounded-full hover:bg-white/10 ${iconColorClass}`}>
              <IoHeartOutline className="h-6 w-6" />
            </button>
            <button 
              className={`p-2 transition-colors rounded-full hover:bg-white/10 relative group ${iconColorClass}`}
              onClick={toggleCart}
            >
              <IoCartOutline className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-primary rounded-full"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <Transition show={isMobileMenuOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 md:hidden" onClose={setIsMobileMenuOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative flex w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl">
                <div className="flex px-4 pb-2 pt-5 justify-between items-center border-b border-gray-100">
                  <Link to="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                    <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-white font-bold text-lg">
                      T
                    </div>
                    <span className="font-bold text-xl tracking-tight text-secondary">
                      Tool<span className="text-primary">Docker</span>
                    </span>
                  </Link>
                  <button
                    type="button"
                    className="-m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:text-gray-500"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="sr-only">Close menu</span>
                    <IoClose className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>

                {/* Mobile Search */}
                <div className="px-4 py-4 border-b border-gray-100">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <IoSearch className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
                      placeholder="Search..."
                    />
                  </div>
                </div>

                <div className="space-y-1 px-4 py-4">
                  {/* Products Dropdown */}
                  <div>
                    <button
                      onClick={() => toggleCategory('products')}
                      className="flex w-full items-center justify-between py-2 text-base font-medium text-gray-900 hover:text-primary"
                    >
                      <span>Products</span>
                      <IoChevronDown
                        className={`h-5 w-5 transition-transform duration-200 ${expandedCategory === 'products' ? 'rotate-180 text-primary' : 'text-gray-400'}`}
                      />
                    </button>
                    <AnimatePresence>
                      {expandedCategory === 'products' && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1 pl-4 pt-2 pb-2">
                            {categories.map((item) => (
                              <Link
                                key={item.name}
                                to={`/shop?category=${item.name.toLowerCase()}`}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center py-2 text-sm text-gray-600 hover:text-primary"
                              >
                                <span className="mr-3 text-lg text-primary/70">{item.icon}</span>
                                {item.name}
                              </Link>
                            ))}
                            <Link
                              to="/shop"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center py-2 text-sm font-medium text-primary hover:text-primary/80 mt-2"
                            >
                              View All Products <IoChevronForward className="ml-1" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    to="/shop"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-base font-medium text-gray-900 hover:text-primary"
                  >
                    Shop
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-base font-medium text-gray-900 hover:text-primary"
                  >
                    About
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-base font-medium text-gray-900 hover:text-primary"
                  >
                    Contact
                  </Link>
                </div>

                <div className="border-t border-gray-200 px-4 py-6">
                  <div className="space-y-4">
                    <Link to="/account" className="flex items-center text-base font-medium text-gray-900 hover:text-primary">
                      <IoPersonOutline className="mr-3 h-6 w-6 text-gray-400" />
                      My Account
                    </Link>
                    <Link to="/wishlist" className="flex items-center text-base font-medium text-gray-900 hover:text-primary">
                      <IoHeartOutline className="mr-3 h-6 w-6 text-gray-400" />
                      Wishlist
                    </Link>
                  </div>
                  
                  <div className="mt-6">
                    <Link
                      to="/shop"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex w-full items-center justify-center rounded-md border border-transparent bg-primary px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-primary/90"
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </header>
  );
}
