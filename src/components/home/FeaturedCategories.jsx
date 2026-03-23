import Link from 'next/link';
import Image from 'next/image';
import { categories } from '@/data/products';

const FeaturedCategories = () => {
  return (
    <section className="py-24 bg-nike-white dark:bg-nike-black">
      <div className="container mx-auto px-6">
        <h2 className="font-inter font-black text-4xl uppercase mb-12 flex items-center gap-4">
          The Essentials
          <div className="h-[2px] flex-grow bg-nike-grey/20" />
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link 
              key={category.name} 
              href={`/products?category=${category.name.toLowerCase()}`}
              className="group relative h-[500px] overflow-hidden bg-nike-grey/10"
            >
              <Image 
                src={category.image} 
                alt={category.name} 
                fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-nike-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute bottom-8 left-8">
                <h3 className="text-nike-white font-inter font-black text-3xl uppercase tracking-tighter mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {category.name}
                </h3>
                <span className="inline-block px-6 py-2 bg-nike-white text-nike-black font-inter font-bold uppercase text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  Shop
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
