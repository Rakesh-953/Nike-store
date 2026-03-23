import Hero from "@/components/home/Hero";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import TrendingCarousel from "@/components/home/TrendingCarousel";
import PromoBanner from "@/components/home/PromoBanner";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <FeaturedCategories />
      <TrendingCarousel />
      <PromoBanner />
      {/* Spacer for footer */}
      <section className="h-24 bg-nike-white dark:bg-nike-black" />
    </div>
  );
}
