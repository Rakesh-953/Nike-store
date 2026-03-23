import Link from 'next/link';
import Image from 'next/image';

const PromoBanner = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-6">
        <div className="relative h-[400px] sm:h-[600px] overflow-hidden group">
          <Image 
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070&auto=format&fit=crop" 
            alt="Promotion" 
            fill sizes="100vw"
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-nike-black/40" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <h3 className="font-inter font-black text-4xl sm:text-7xl text-nike-white uppercase tracking-tighter mb-6">
              Just Do It. <br /> In Style.
            </h3>
            <p className="font-outfit text-nike-white/80 text-lg mb-8 max-w-xl">
              Discover the latest collections and classic silhouettes that define the culture of sport.
            </p>
            <Link href="/products" className="bg-nike-white text-nike-black px-12 py-4 font-inter font-bold uppercase tracking-widest hover:bg-nike-accent transition-colors">
              Explore New Drops
            </Link>
          </div>
          
          <div className="absolute top-8 left-8 border-[0.5px] border-nike-white/30 p-4">
            <span className="text-nike-white font-inter font-bold uppercase text-[10px] tracking-widest">Limited Edition</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
