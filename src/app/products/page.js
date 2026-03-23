'use client';

import React, { useState, use } from 'react';
import { products } from '@/data/products';
import ProductCard from '@/components/products/ProductCard';

const ProductListing = ({ searchParams: searchParamsPromise }) => {
  const searchParams = use(searchParamsPromise);
  const categoryFilter = searchParams?.category || 'all';
  const [activeFilters, setActiveFilters] = useState({
    category: categoryFilter,
    price: 'all',
  });

  const filteredProducts = products.filter(p => {
    if (activeFilters.category !== 'all' && p.category.toLowerCase() !== activeFilters.category.toLowerCase()) return false;
    return true;
  });

  return (
    <div className="pt-32 pb-24 bg-nike-white dark:bg-nike-black min-h-screen">
      <div className="container mx-auto px-6">
        <header className="mb-12">
          <h1 className="font-inter font-black text-4xl md:text-6xl uppercase tracking-tighter">
            {activeFilters.category === 'all' ? 'All Products' : `${activeFilters.category}'s Collection`}
            <span className="text-nike-grey ml-4">({filteredProducts.length})</span>
          </h1>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 space-y-8">
            <div>
              <h3 className="font-inter font-bold uppercase text-xs tracking-widest mb-4">Categories</h3>
              <ul className="space-y-2">
                {['all', 'men', 'women', 'kids'].map((cat) => (
                  <li key={cat}>
                    <button 
                      onClick={() => setActiveFilters({...activeFilters, category: cat})}
                      className={`font-outfit text-sm capitalize hover:text-nike-black dark:hover:text-nike-white transition-colors ${
                        activeFilters.category === cat ? 'font-bold underline underline-offset-4' : 'text-nike-grey'
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            {/* Add more filters here later */}
          </aside>

          {/* Grid */}
          <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
