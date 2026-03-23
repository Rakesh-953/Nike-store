'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/useCartStore';
import { IoTrashOutline, IoAddOutline, IoRemoveOutline } from 'react-icons/io5';

const CartPage = () => {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="pt-48 pb-24 text-center space-y-6">
        <h1 className="font-inter font-black text-4xl uppercase">Your Bag is Empty</h1>
        <p className="font-outfit text-nike-grey">There are no items in your bag. Come on, let&apos;s find some kicks!</p>
        <Link href="/products" className="inline-block px-10 py-4 bg-nike-black dark:bg-nike-white text-nike-white dark:text-nike-black font-inter font-bold uppercase tracking-widest text-sm">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-nike-white dark:bg-nike-black min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        <h1 className="font-inter font-black text-4xl uppercase mb-12">Bag</h1>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Items List */}
          <div className="flex-grow space-y-8">
            {items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 pb-8 border-b border-nike-grey/10">
                <div className="relative w-24 h-24 sm:w-40 sm:h-40 bg-nike-grey/10 flex-shrink-0">
                  <Image src={item.images[0]} alt={item.name} fill sizes="(max-width: 640px) 96px, 160px" className="object-cover" />
                </div>
                
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-inter font-black text-lg uppercase tracking-tight">{item.name}</h3>
                      <p className="font-outfit font-bold">${item.price * item.quantity}</p>
                    </div>
                    <p className="font-outfit text-sm text-nike-grey capitalize">{item.category}&apos;s Shoes</p>
                    <p className="font-outfit text-sm text-nike-grey mt-2">Size: {item.selectedSize}</p>
                  </div>

                  <div className="flex items-center gap-6 mt-4">
                    <div className="flex items-center border border-nike-grey/30 rounded-full px-3 py-1">
                      <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)} className="p-1 hover:text-nike-accent transition-colors">
                        <IoRemoveOutline />
                      </button>
                      <span className="font-inter font-bold text-sm w-8 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)} className="p-1 hover:text-nike-accent transition-colors">
                        <IoAddOutline />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id, item.selectedSize)} className="text-xl text-nike-grey hover:text-nike-black dark:hover:text-nike-white transition-colors">
                      <IoTrashOutline />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="w-full lg:w-96 space-y-8">
            <h2 className="font-inter font-black text-2xl uppercase">Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-outfit">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-outfit">
                <span>Estimated Shipping & Handling</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-sm font-outfit">
                <span>Estimated Tax</span>
                <span>—</span>
              </div>
              <div className="border-t border-nike-grey/10 pt-4 flex justify-between font-inter font-black text-lg uppercase">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <Link href="/checkout" className="block w-full py-5 bg-nike-black dark:bg-nike-white text-nike-white dark:text-nike-black font-inter font-black uppercase tracking-[0.2em] text-sm text-center hover:opacity-90 transition-opacity rounded-full">
              Checkout
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
