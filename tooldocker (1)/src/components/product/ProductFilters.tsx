// @ts-nocheck
import { useState } from 'react';
import { Disclosure, Transition } from '@headlessui/react';
import { IoChevronDown, IoChevronUp } from 'react-icons/io5';

interface FilterProps {
  onFilterChange: (filters: any) => void;
}

export default function ProductFilters({ onFilterChange }: FilterProps) {
  const [priceRange, setPriceRange] = useState(2000);

  return (
    <div className="space-y-6">
      {/* Price Filter */}
      <div className="border-b border-gray-200 pb-6">
        <h3 className="text-sm font-medium text-gray-900 mb-4">Price Range</h3>
        <div className="px-2">
          <input
            type="range"
            min="0"
            max="5000"
            step="50"
            value={priceRange}
            onChange={(e) => setPriceRange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>$0</span>
            <span className="font-bold text-primary">${priceRange}</span>
          </div>
        </div>
      </div>

      {/* Categories */}
      <Disclosure defaultOpen>
        {({ open }) => (
          <div className="border-b border-gray-200 pb-6">
            <Disclosure.Button className="flex w-full items-center justify-between py-3 text-sm text-gray-400 hover:text-gray-500">
              <span className="font-medium text-gray-900">Category</span>
              <span className="ml-6 flex items-center">
                {open ? <IoChevronUp className="h-5 w-5" /> : <IoChevronDown className="h-5 w-5" />}
              </span>
            </Disclosure.Button>
            <Transition
              enter="transition duration-100 ease-out"
              enterFrom="transform scale-95 opacity-0"
              enterTo="transform scale-100 opacity-100"
              leave="transition duration-75 ease-out"
              leaveFrom="transform scale-100 opacity-100"
              leaveTo="transform scale-95 opacity-0"
            >
              <Disclosure.Panel className="pt-4 pb-2">
                <div className="space-y-4">
                  {['Steel Sections', 'Spare Parts', 'Tools', 'Mechanical Components', 'Safety Gear'].map((category) => (
                    <div key={category} className="flex items-center">
                      <input
                        id={`filter-${category}`}
                        name="category[]"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <label htmlFor={`filter-${category}`} className="ml-3 text-sm text-gray-600">
                        {category}
                      </label>
                    </div>
                  ))}
                </div>
              </Disclosure.Panel>
            </Transition>
          </div>
        )}
      </Disclosure>

      {/* Availability */}
      <Disclosure defaultOpen>
        {({ open }) => (
          <div className="border-b border-gray-200 pb-6">
            <Disclosure.Button className="flex w-full items-center justify-between py-3 text-sm text-gray-400 hover:text-gray-500">
              <span className="font-medium text-gray-900">Availability</span>
              <span className="ml-6 flex items-center">
                {open ? <IoChevronUp className="h-5 w-5" /> : <IoChevronDown className="h-5 w-5" />}
              </span>
            </Disclosure.Button>
            <Disclosure.Panel className="pt-4 pb-2">
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    id="filter-instock"
                    name="availability[]"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <label htmlFor="filter-instock" className="ml-3 text-sm text-gray-600">
                    In Stock
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="filter-preorder"
                    name="availability[]"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <label htmlFor="filter-preorder" className="ml-3 text-sm text-gray-600">
                    Pre-Order
                  </label>
                </div>
              </div>
            </Disclosure.Panel>
          </div>
        )}
      </Disclosure>

      {/* Brands */}
      <Disclosure>
        {({ open }) => (
          <div className="border-b border-gray-200 pb-6">
            <Disclosure.Button className="flex w-full items-center justify-between py-3 text-sm text-gray-400 hover:text-gray-500">
              <span className="font-medium text-gray-900">Brand</span>
              <span className="ml-6 flex items-center">
                {open ? <IoChevronUp className="h-5 w-5" /> : <IoChevronDown className="h-5 w-5" />}
              </span>
            </Disclosure.Button>
            <Disclosure.Panel className="pt-4 pb-2">
              <div className="space-y-4">
                {['SteelCo', 'MachPro', 'HydroForce', 'DrillMaster', 'WeldTech'].map((brand) => (
                  <div key={brand} className="flex items-center">
                    <input
                      id={`filter-${brand}`}
                      name="brand[]"
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <label htmlFor={`filter-${brand}`} className="ml-3 text-sm text-gray-600">
                      {brand}
                    </label>
                  </div>
                ))}
              </div>
            </Disclosure.Panel>
          </div>
        )}
      </Disclosure>
    </div>
  );
}
