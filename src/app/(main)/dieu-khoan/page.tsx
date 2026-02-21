import { PageHero } from "@/components/shared/page-hero";
import { SectionContainer } from "@/components/shared/section-container";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Điều Khoản Sử Dụng | Miền Trung Chill",
  description:
    "Quy định và điều khoản khi sử dụng dịch vụ của Miền Trung Chill, bao gồm chính sách affiliate, bản quyền nội dung và giới hạn trách nhiệm.",
  alternates: {
    canonical: "https://mientrungchill.vn/dieu-khoan",
  },
};

export default function TermsPage() {
  return (
    <div>
      <PageHero
        title="Điều khoản sử dụng"
        subtitle="Quy định và điều khoản khi sử dụng dịch vụ của Miền Trung Chill"
        gradient="ocean"
        showBreadcrumb
      />

      <SectionContainer background="white">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Chấp nhận điều khoản
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Bằng việc truy cập và sử dụng website mientrungchill.vn, bạn
                đồng ý tuân thủ các điều khoản và điều kiện được nêu trong tài
                liệu này. Nếu bạn không đồng ý với bất kỳ phần nào của các điều
                khoản này, vui lòng không sử dụng dịch vụ của chúng tôi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. Sử dụng dịch vụ
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Bạn cam kết sử dụng dịch vụ của chúng tôi một cách hợp pháp và
                không:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Vi phạm bất kỳ luật pháp nào của Việt Nam</li>
                <li>
                  Đăng tải nội dung vi phạm bản quyền, xúc phạm, hoặc không phù
                  hợp
                </li>
                <li>Sử dụng dịch vụ để gửi spam hoặc quảng cáo trái phép</li>
                <li>Can thiệp vào hoạt động bình thường của website</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. Công bố về Affiliate
              </h2>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <p className="text-gray-700 leading-relaxed font-medium">
                  <strong>Quan trọng:</strong> Miền Trung Chill tham gia các
                  chương trình tiếp thị liên kết (affiliate marketing) với
                  Shopee, Lazada, Tiki và các nền tảng thương mại điện tử khác.
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Khi bạn nhấp vào các liên kết sản phẩm trên website và thực hiện
                mua hàng, chúng tôi có thể nhận được một khoản hoa hồng từ nhà
                cung cấp mà không làm tăng giá sản phẩm của bạn. Điều này giúp
                chúng tôi duy trì và phát triển nội dung chất lượng.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Nội dung và bản quyền
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Tất cả nội dung trên website bao gồm văn bản, hình ảnh, logo, và
                thiết kế đều thuộc quyền sở hữu của Miền Trung Chill hoặc được
                sử dụng với sự cho phép. Bạn không được sao chép, phân phối,
                hoặc sử dụng nội dung này cho mục đích thương mại mà không có sự
                đồng ý bằng văn bản từ chúng tôi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Tính chính xác của thông tin
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Chúng tôi cố gắng cung cấp thông tin chính xác và cập nhật nhất
                về sản phẩm, địa điểm, và giá cả. Tuy nhiên, chúng tôi không đảm
                bảo tính chính xác tuyệt đối và không chịu trách nhiệm về bất kỳ
                sai sót nào. Giá cả và tình trạng sản phẩm có thể thay đổi mà
                không cần thông báo trước.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Giới hạn trách nhiệm
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Miền Trung Chill không chịu trách nhiệm về:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>
                  Chất lượng sản phẩm hoặc dịch vụ được cung cấp bởi bên thứ ba
                </li>
                <li>
                  Bất kỳ thiệt hại nào phát sinh từ việc sử dụng thông tin trên
                  website
                </li>
                <li>Gián đoạn dịch vụ hoặc lỗi kỹ thuật</li>
                <li>Nội dung trên các website liên kết bên ngoài</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Thay đổi điều khoản
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Chúng tôi có quyền thay đổi các điều khoản này bất kỳ lúc nào.
                Các thay đổi sẽ có hiệu lực ngay khi được đăng tải trên website.
                Việc bạn tiếp tục sử dụng dịch vụ sau khi có thay đổi đồng nghĩa
                với việc bạn chấp nhận các điều khoản mới.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Luật áp dụng
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Các điều khoản này được điều chỉnh và giải thích theo pháp luật
                Việt Nam. Mọi tranh chấp phát sinh sẽ được giải quyết tại tòa án
                có thẩm quyền tại Đà Nẵng, Việt Nam.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. Liên hệ
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Nếu bạn có bất kỳ câu hỏi nào về các điều khoản này, vui lòng
                liên hệ với chúng tôi qua email:{" "}
                <a
                  href="mailto:hello@mientrungchill.vn"
                  className="text-[#1E90FF] hover:text-[#FF6B35]"
                >
                  hello@mientrungchill.vn
                </a>
              </p>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                Cập nhật lần cuối: 16/02/2026
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
