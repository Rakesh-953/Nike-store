'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';

const CheckoutPage = () => {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleComplete = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    clearCart();
  };

  if (items.length === 0 && !isSuccess) {
    return <div className="pt-48 text-center">Nothing to checkout. <Link href="/products" className="underline">Shop</Link></div>;
  }

  if (isSuccess) {
    return (
      <div className="pt-48 pb-24 text-center space-y-8">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex justify-center">
          <div className="w-24 h-24 bg-nike-accent rounded-full flex items-center justify-center">
            <span className="text-nike-black text-5xl font-black">✓</span>
          </div>
        </motion.div>
        <h1 className="font-inter font-black text-5xl md:text-7xl uppercase tracking-tighter">SUCCESS!</h1>
        <p className="font-outfit text-nike-grey max-w-md mx-auto">Your order has been placed. Check your email for confirmation. (Not really, this is a demo!)</p>
        <Link href="/" className="inline-block px-12 py-4 bg-nike-black dark:bg-nike-white text-nike-white dark:text-nike-black font-inter font-bold uppercase tracking-widest text-sm">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-nike-white dark:bg-nike-black min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form Side */}
          <div className="space-y-12">
            <h1 className="font-inter font-black text-4xl uppercase">Checkout</h1>
            
            <form onSubmit={handleComplete} className="space-y-8">
              {/* Delivery info */}
              <div className="space-y-6">
                <h3 className="font-inter font-bold text-xl uppercase tracking-tight">Delivery Options</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input required type="text" placeholder="First Name" className="p-4 bg-transparent border border-nike-grey/30 focus:border-nike-black dark:focus:border-nike-white outline-none font-outfit" />
                  <input required type="text" placeholder="Last Name" className="p-4 bg-transparent border border-nike-grey/30 focus:border-nike-black dark:focus:border-nike-white outline-none font-outfit" />
                </div>
                <input required type="text" placeholder="Address Line 1" className="w-full p-4 bg-transparent border border-nike-grey/30 focus:border-nike-black dark:focus:border-nike-white outline-none font-outfit" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input required type="text" placeholder="City" className="p-4 bg-transparent border border-nike-grey/30 focus:border-nike-black dark:focus:border-nike-white outline-none font-outfit" />
                  <input required type="text" placeholder="Postal Code" className="p-4 bg-transparent border border-nike-grey/30 focus:border-nike-black dark:focus:border-nike-white outline-none font-outfit" />
                  <input required type="text" placeholder="Country" className="p-4 bg-transparent border border-nike-grey/30 focus:border-nike-black dark:focus:border-nike-white outline-none font-outfit" />
                </div>
              </div>

              {/* Payment placeholder */}
              <div className="space-y-6">
                <h3 className="font-inter font-bold text-xl uppercase tracking-tight">Payment</h3>
                <div className="p-12 border border-dashed border-nike-grey/30 rounded-lg text-center font-outfit text-nike-grey">
                  Payment selection integration would go here.
                </div>
              </div>

              <button type="submit" className="w-full py-5 bg-nike-black dark:bg-nike-white text-nike-white dark:text-nike-black font-inter font-black uppercase tracking-[0.2em] text-sm hover:opacity-90 transition-opacity">
                Place Order
              </button>
            </form>
          </div>

          {/* Summary Side */}
          <div className="space-y-8 bg-nike-grey/5 p-8 h-fit">
            <h2 className="font-inter font-black text-2xl uppercase">In Your Bag</h2>
            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                  <div className="relative w-16 h-16 bg-nike-grey/10 flex-shrink-0 overflow-hidden">
                    <Image src={item.images[0]} alt={item.name} fill sizes="64px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-inter font-bold text-sm uppercase">{item.name}</p>
                    <p className="font-outfit text-xs text-nike-grey">Size {item.selectedSize} | Qty {item.quantity}</p>
                    <p className="font-outfit text-sm font-bold mt-1">${item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-nike-grey/10 pt-6 space-y-2">
              <div className="flex justify-between text-sm"><span>Subtotal</span><span>${getTotalPrice().toFixed(2)}</span></div>
              <div className="flex justify-between text-sm font-black uppercase pt-2"><span>Total</span><span>${getTotalPrice().toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
