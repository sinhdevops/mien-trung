import { PageHero } from "@/components/shared/page-hero";
import { SectionContainer } from "@/components/shared/section-container";
import { Users, Target, Heart, Shield } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Về Miền Trung Chill - Câu Chuyện Người Con Cẩm Lệ | Miền Trung Chill",
  description:
    "Tìm hiểu về dự án Miền Trung Chill, hành trình của Văn Sinh và tình yêu với đặc sản, văn hóa quê hương Đà Nẵng. Sứ mệnh lan tỏa giá trị thật.",
  alternates: {
    canonical: "https://mientrungchill.vn/ve-chung-toi",
  },
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        title="Về Miền Trung Chill"
        subtitle="Câu chuyện về người con Cẩm Lệ và tình yêu với quê hương"
        gradient="tropical"
        showBreadcrumb
      />

      {/* Story Section */}
      <SectionContainer background="white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <Image
                src="/images/about/van-sinh.jpg"
                alt="Văn Sinh - Người sáng lập Miền Trung Chill"
                width={600}
                height={600}
                className="rounded-3xl shadow-2xl object-cover"
                priority
              />
            </div>
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-6">
                Xin chào, mình là Văn Sinh
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Mình sinh ra và lớn lên tại Cẩm Lệ, Đà Nẵng - nơi nổi tiếng
                  với bánh khô mè thơm ngon và con người thân thiện. Từ nhỏ,
                  mình đã quen với hương vị mặn mòi của biển cả và sự nồng hậu
                  của người miền Trung.
                </p>
                <p>
                  Sau nhiều năm học tập và làm việc ở thành phố lớn, mình nhận
                  ra rằng những gì quý giá nhất vẫn là những điều giản dị từ quê
                  hương: món ăn đặc sản làm thủ công, những quán cà phê view
                  biển chill, và câu chuyện về con người nơi đây.
                </p>
                <p>
                  <strong className="text-[#FF6B35]">Miền Trung Chill</strong>{" "}
                  ra đời từ mong muốn chia sẻ những giá trị văn hóa, ẩm thực
                  chân thật của miền Trung với mọi người, đặc biệt là những bạn
                  trẻ yêu thích khám phá và trải nghiệm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>

      {/* Mission Section */}
      <SectionContainer background="beige">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-black text-gray-900 mb-6">
            Sứ mệnh của chúng mình
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Chia sẻ đặc sản thật, vibe chill miền Trung qua review địa phương
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 gradient-sunset rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Chân thật</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Tất cả đánh giá và giới thiệu đều dựa trên trải nghiệm thực tế,
              không PR ảo
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-gradient-ocean rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Địa phương</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Ưu tiên giới thiệu sản phẩm và địa điểm của người dân địa phương
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-gradient-tropical rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Uy tín</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Cam kết chất lượng sản phẩm, giá cả minh bạch, giao hàng đúng hẹn
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-gradient-beach rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Minh bạch</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Công khai về affiliate links, chúng mình nhận hoa hồng từ các nền
              tảng
            </p>
          </div>
        </div>
      </SectionContainer>

      {/* CTA Section */}
      <SectionContainer background="white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-6">
            Cùng nhau khám phá miền Trung
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Nếu bạn có câu chuyện, địa điểm, hoặc đặc sản nào muốn chia sẻ, đừng
            ngần ngại liên hệ với chúng mình nhé!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/lien-he"
              className="px-8 py-4 gradient-sunset text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              Liên hệ ngay
            </a>
            <a
              href="/hop-tac"
              className="px-8 py-4 bg-white border-2 border-[#1E90FF] text-[#1E90FF] rounded-full font-bold hover:bg-[#1E90FF] hover:text-white transition-all"
            >
              Hợp tác với chúng mình
            </a>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
