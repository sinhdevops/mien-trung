
import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ProductCard } from './product-card';
import { products } from '@/data/mock-data';

export const ProductSection: React.FC = () => {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <section id="home-dac-san" className="py-24 bg-beige">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Đặc sản miền Trung <br/> <span className="text-[#FF6B35]">hot nhất 2026</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">Tuyển chọn những món ngon trứ danh từ các làng nghề truyền thống Đà Nẵng, Quảng Nam. Ship toàn quốc, cam kết chất lượng.</p>
          </div>
          <Link href="/dac-san" className="mt-8 md:mt-0 px-6 py-3 bg-white text-[#FF6B35] font-bold rounded-2xl border-2 border-[#FF6B35]/10 flex items-center hover:bg-[#FF6B35] hover:text-white transition-all shadow-sm group">
            Xem tất cả <ChevronRight className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
