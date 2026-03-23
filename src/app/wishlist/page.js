'use client';

import Link from 'next/link';
import { useWishlistStore } from '@/store/useWishlistStore';
import ProductCard from '@/components/products/ProductCard';

export default function WishlistPage() {
  const { items } = useWishlistStore();

  if (items.length === 0) {
    return (
      <div className="pt-48 pb-24 text-center space-y-6 min-h-screen bg-nike-white dark:bg-nike-black">
        <h1 className="font-inter font-black text-4xl uppercase dark:text-nike-white">Your Favourites</h1>
        <p className="font-outfit text-nike-grey">You haven&apos;t saved any items to your favourites yet.</p>
        <Link href="/products" className="inline-block px-10 py-4 bg-nike-black dark:bg-nike-white text-nike-white dark:text-nike-black font-inter font-bold uppercase tracking-widest text-sm transition-opacity hover:opacity-80">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-nike-white dark:bg-nike-black min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl">
        <header className="mb-12 flex justify-between items-end">
          <h1 className="font-inter font-black text-4xl uppercase tracking-tighter dark:text-nike-white">
            Favourites
          </h1>
          <p className="font-outfit text-nike-grey font-medium uppercase tracking-widest text-xs hidden sm:block">
            {items.length} {items.length === 1 ? 'Item' : 'Items'}
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 gap-y-12">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
