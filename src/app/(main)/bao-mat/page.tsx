import { PageHero } from "@/components/shared/page-hero";
import { SectionContainer } from "@/components/shared/section-container";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chính Sách Bảo Mật | Miền Trung Chill",
  description:
    "Chính sách bảo mật của Miền Trung Chill: cách thu thập và sử dụng dữ liệu cá nhân, chính sách cookie, và quyền riêng tư theo Nghị định 13/2023/NĐ-CP.",
  alternates: {
    canonical: "https://mientrungchill.vn/bao-mat",
  },
};

export default function PrivacyPage() {
  return (
    <div>
      <PageHero
        title="Chính sách bảo mật"
        subtitle="Cam kết bảo vệ thông tin cá nhân của bạn"
        gradient="beach"
        showBreadcrumb
      />

      <SectionContainer background="white">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Giới thiệu
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Miền Trung Chill cam kết bảo vệ quyền riêng tư và thông tin cá
                nhân của bạn. Chính sách này giải thích cách chúng tôi thu thập,
                sử dụng, và bảo vệ thông tin của bạn khi sử dụng website
                mientrungchill.vn.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. Thông tin chúng tôi thu thập
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Chúng tôi có thể thu thập các loại thông tin sau:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>
                  <strong>Thông tin cá nhân:</strong> Họ tên, email, số điện
                  thoại khi bạn điền form liên hệ
                </li>
                <li>
                  <strong>Thông tin kỹ thuật:</strong> Địa chỉ IP, loại trình
                  duyệt, thiết bị, thời gian truy cập
                </li>
                <li>
                  <strong>Cookies:</strong> Dữ liệu về hành vi duyệt web để cải
                  thiện trải nghiệm
                </li>
                <li>
                  <strong>Dữ liệu phân tích:</strong> Thông tin về cách bạn sử
                  dụng website (Google Analytics)
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. Mục đích sử dụng thông tin
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Chúng tôi sử dụng thông tin của bạn để:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Phản hồi các yêu cầu liên hệ và hỗ trợ khách hàng</li>
                <li>
                  Gửi newsletter và thông tin về sản phẩm/dịch vụ mới (nếu bạn
                  đăng ký)
                </li>
                <li>
                  Cải thiện nội dung và trải nghiệm người dùng trên website
                </li>
                <li>Phân tích hành vi người dùng để tối ưu hóa dịch vụ</li>
                <li>Tuân thủ các yêu cầu pháp lý</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Chia sẻ thông tin với bên thứ ba
              </h2>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                <p className="text-gray-700 leading-relaxed">
                  Chúng tôi <strong>không bán</strong> thông tin cá nhân của bạn
                  cho bên thứ ba.
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                Tuy nhiên, chúng tôi có thể chia sẻ thông tin với:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>
                  <strong>Đối tác affiliate:</strong> Khi bạn nhấp vào link sản
                  phẩm, các nền tảng như Shopee, Lazada, Tiki có thể nhận được
                  thông tin cơ bản để theo dõi giao dịch
                </li>
                <li>
                  <strong>Nhà cung cấp dịch vụ:</strong> Google Analytics,
                  hosting provider để vận hành website
                </li>
                <li>
                  <strong>Yêu cầu pháp lý:</strong> Khi được yêu cầu bởi cơ quan
                  có thẩm quyền
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Cookies
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Website sử dụng cookies để cải thiện trải nghiệm người dùng.
                Cookies là các file nhỏ được lưu trên thiết bị của bạn. Bạn có
                thể từ chối cookies thông qua cài đặt trình duyệt, nhưng điều
                này có thể ảnh hưởng đến một số tính năng của website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Quyền của bạn
              </h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân, bạn có
                quyền:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Truy cập và xem thông tin cá nhân mà chúng tôi lưu trữ</li>
                <li>Yêu cầu chỉnh sửa thông tin không chính xác</li>
                <li>Yêu cầu xóa thông tin cá nhân (trong một số trường hợp)</li>
                <li>Rút lại sự đồng ý xử lý dữ liệu bất kỳ lúc nào</li>
                <li>
                  Khiếu nại với cơ quan có thẩm quyền nếu quyền của bạn bị vi
                  phạm
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Bảo mật thông tin
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Chúng tôi áp dụng các biện pháp bảo mật kỹ thuật và tổ chức phù
                hợp để bảo vệ thông tin của bạn khỏi truy cập trái phép, mất
                mát, hoặc tiết lộ. Tuy nhiên, không có phương thức truyền tải
                qua internet nào là 100% an toàn, và chúng tôi không thể đảm bảo
                tuyệt đối.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Liên kết đến website khác
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Website của chúng tôi có thể chứa liên kết đến các website bên
                thứ ba (Shopee, Lazada, Tiki, v.v.). Chúng tôi không chịu trách
                nhiệm về chính sách bảo mật của các website này. Chúng tôi
                khuyến khích bạn đọc chính sách bảo mật của họ trước khi cung
                cấp thông tin.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. Thay đổi chính sách
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Chúng tôi có thể cập nhật chính sách bảo mật này theo thời gian.
                Mọi thay đổi sẽ được đăng tải trên trang này với ngày cập nhật
                mới. Chúng tôi khuyến khích bạn xem lại chính sách định kỳ.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                10. Liên hệ
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Nếu bạn có bất kỳ câu hỏi nào về chính sách bảo mật này hoặc
                muốn thực hiện quyền của mình, vui lòng liên hệ:
              </p>
              <div className="bg-gray-50 p-4 rounded-xl mt-4">
                <p className="text-gray-700">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:privacy@mientrungchill.vn"
                    className="text-[#1E90FF] hover:text-[#FF6B35]"
                  >
                    privacy@mientrungchill.vn
                  </a>
                </p>
                <p className="text-gray-700 mt-2">
                  <strong>Địa chỉ:</strong> Cẩm Lệ, Đà Nẵng, Việt Nam
                </p>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                Cập nhật lần cuối: 16/02/2026
                <br />
                Tuân thủ Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
