import React from "react";
import Link from "next/link";

export const FadeIn: React.FC<{
  children: React.ReactNode;
  delay?: string;
}> = ({ children, delay = "0s" }) => {
  return (
    <div
      className="animate-in fade-in duration-1000 fill-mode-both"
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
};

export const HeroBanner: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-gray-300"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1559592413-7ece759cae26?auto=format&fit=crop&w=1920&q=80")',
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="absolute inset-0 bg-linear-to-br from-blue-900/60 via-black/30 to-[#FF6B35]/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <FadeIn>
          <h1 className="text-6xl md:text-9xl font-bold text-white mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] tracking-tight">
            Miền Trung Chill
          </h1>
        </FadeIn>
        <FadeIn delay="0.2s">
          <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-3xl mx-auto font-medium tracking-wide leading-relaxed drop-shadow-md">
            Đặc sản Đà Nẵng thật – Quà lưu niệm chill – Ăn uống giới trẻ – Du
            lịch vibe địa phương từ Cẩm Lệ.
          </p>
        </FadeIn>
        <FadeIn delay="0.4s">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              href="/dac-san"
              className="px-10 py-4 bg-[#FF6B35] text-white rounded-full font-bold text-lg hover:bg-[#e85a2a] transition-all transform hover:scale-105 shadow-[0_10px_20px_-5px_rgba(255,107,53,0.5)] w-full sm:w-auto text-center"
            >
              Khám phá đặc sản
            </Link>
            <Link
              href="/blog"
              className="px-10 py-4 bg-white/15 backdrop-blur-lg text-white border-2 border-white/40 rounded-full font-bold text-lg hover:bg-white/25 transition-all w-full sm:w-auto shadow-lg text-center"
            >
              Đọc blog chill
            </Link>
          </div>
        </FadeIn>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-16 rounded-full bg-linear-to-b from-white/0 via-white/80 to-white/0"></div>
      </div>
    </section>
  );
};
