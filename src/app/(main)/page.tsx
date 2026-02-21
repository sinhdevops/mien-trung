import { HeroBanner } from "@/components/features/home/hero-banner";
import { ProductSection } from "@/components/features/home/product-section";
import { Metadata } from "next";
import dynamic from "next/dynamic";

const BlogSection = dynamic(
  () =>
    import("@/components/features/home/blog-section").then(
      (mod) => mod.BlogSection,
    ),
  { ssr: true },
);
const LocationSection = dynamic(
  () =>
    import("@/components/features/home/location-section").then(
      (mod) => mod.LocationSection,
    ),
  { ssr: true },
);
export const metadata: Metadata = {
  title: "Miền Trung Chill - Đặc Sản Đà Nẵng Chính Gốc & Địa Điểm Chill",
  description:
    "Khám phá đặc sản miền Trung chính gốc từ Cẩm Lệ: mực rim me, chả bò, bánh khô mè. Địa điểm ăn uống chill nhất Đà Nẵng & blog trải nghiệm thật cho giới trẻ. Ship toàn quốc.",
  alternates: {
    canonical: "https://mientrungchill.vn",
  },
};

export default function HomePage() {
  return (
    <div className="space-y-12">
      <HeroBanner />
      <ProductSection />

      {/* Call to Action Banner */}
      <section
        className="py-24 gradient-sunset text-white relative overflow-hidden"
        aria-label="Giới thiệu về Miền Trung Chill"
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 drop-shadow-md text-white">
            Chill theo cách người Đà Nẵng
          </h2>
          <p className="text-xl md:text-2xl text-white/95 mb-14 max-w-4xl mx-auto font-medium leading-relaxed drop-shadow-sm">
            Dù bạn là khách du lịch hay người con xa quê, chúng mình mong rằng
            &quot;Miền Trung Chill&quot; sẽ là nơi bạn tìm thấy một chút hơi thở
            mặn mòi của biển cả và sự nồng hậu của con người Trung Bộ.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-white/15 backdrop-blur-xl p-10 rounded-[3rem] border border-white/20 w-56 shadow-2xl transition-transform hover:-translate-y-2">
              <span className="block text-5xl font-black mb-2 text-white">
                500+
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/70">
                Địa điểm
              </span>
            </div>
            <div className="bg-white/15 backdrop-blur-xl p-10 rounded-[3rem] border border-white/20 w-56 shadow-2xl transition-transform hover:-translate-y-2">
              <span className="block text-5xl font-black mb-2 text-white">
                10k+
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/70">
                Đơn hàng
              </span>
            </div>
            <div className="bg-white/15 backdrop-blur-xl p-10 rounded-[3rem] border border-white/20 w-56 shadow-2xl transition-transform hover:-translate-y-2">
              <span className="block text-5xl font-black mb-2 text-white">
                50+
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/70">
                Đặc sản
              </span>
            </div>
          </div>
        </div>
      </section>

      <BlogSection />
      <LocationSection />
    </div>
  );
}
