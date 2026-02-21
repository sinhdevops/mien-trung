import { PageHero } from "@/components/shared/page-hero";
import { SectionContainer } from "@/components/shared/section-container";
import { ContactForm } from "@/components/features/contact/contact-form";
import { Handshake, TrendingUp, Users, Megaphone } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Hợp Tác Cùng Miền Trung Chill - Quảng Bá Ẩm Thực & Địa Điểm | Miền Trung Chill",
  description:
    "Hợp tác với Miền Trung Chill để quảng bá thương hiệu, review địa điểm, giới thiệu đặc sản đến cộng đồng yêu ẩm thực miền Trung. Liên hệ để biết thêm.",
  alternates: {
    canonical: "https://mientrungchill.vn/hop-tac",
  },
};

export default function PartnershipPage() {
  return (
    <div>
      <PageHero
        title="Hợp tác cùng Miền Trung Chill"
        subtitle="Cùng nhau lan tỏa vẻ đẹp văn hóa và ẩm thực miền Trung"
        gradient="tropical"
        showBreadcrumb
      />

      <SectionContainer background="white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-gray-900 mb-6">
              Tại sao hợp tác với chúng mình?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Chúng mình kết nối thương hiệu của bạn với cộng đồng yêu thích văn
              hóa và ẩm thực miền Trung
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-beige p-8 rounded-3xl">
              <div className="w-14 h-14 gradient-sunset rounded-full flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Tiếp cận đúng đối tượng
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Độc giả của chúng mình là những người yêu thích khám phá ẩm
                thực, văn hóa miền Trung và sẵn sàng trải nghiệm sản phẩm/dịch
                vụ chất lượng.
              </p>
            </div>

            <div className="bg-beige p-8 rounded-3xl">
              <div className="w-14 h-14 bg-gradient-ocean rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Tăng độ nhận diện
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Nội dung được tối ưu SEO, chia sẻ trên mạng xã hội, giúp thương
                hiệu của bạn tiếp cận rộng rãi hơn.
              </p>
            </div>

            <div className="bg-beige p-8 rounded-3xl">
              <div className="w-14 h-14 bg-gradient-tropical rounded-full flex items-center justify-center mb-4">
                <Megaphone className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Nội dung chất lượng
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Review chân thật, ảnh đẹp, storytelling hấp dẫn - tất cả được
                làm bởi người địa phương am hiểu văn hóa.
              </p>
            </div>

            <div className="bg-beige p-8 rounded-3xl">
              <div className="w-14 h-14 bg-gradient-beach rounded-full flex items-center justify-center mb-4">
                <Handshake className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Linh hoạt & minh bạch
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Nhiều hình thức hợp tác: sponsored post, affiliate, review sản
                phẩm. Báo cáo chi tiết về hiệu quả.
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer background="beige">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-gray-900 mb-8 text-center">
            Hình thức hợp tác
          </h2>

          <div className="space-y-6 mb-16">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                🍜 Quán ăn / Cafe
              </h3>
              <p className="text-gray-600 mb-3">
                Review địa điểm, giới thiệu menu đặc biệt, tạo nội dung check-in
                hấp dẫn
              </p>
              <p className="text-sm text-gray-500">
                Phù hợp với: Quán ăn, cafe, nhà hàng tại Đà Nẵng và miền Trung
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                🎁 Nhà cung cấp đặc sản
              </h3>
              <p className="text-gray-600 mb-3">
                Giới thiệu sản phẩm, hướng dẫn sử dụng, tích hợp affiliate link
                để tăng doanh số
              </p>
              <p className="text-sm text-gray-500">
                Phù hợp với: Cửa hàng đặc sản, nhà sản xuất thực phẩm địa phương
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                🏢 Thương hiệu / Brand
              </h3>
              <p className="text-gray-600 mb-3">
                Sponsored content, brand storytelling, campaign marketing kết
                hợp văn hóa địa phương
              </p>
              <p className="text-sm text-gray-500">
                Phù hợp với: Thương hiệu muốn tiếp cận thị trường miền Trung
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h2 className="text-2xl font-black text-gray-900 mb-6 text-center">
              Liên hệ hợp tác
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Điền thông tin bên dưới, chúng mình sẽ liên hệ lại trong vòng 24
              giờ
            </p>
            <ContactForm />
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
