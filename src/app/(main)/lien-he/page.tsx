import { PageHero } from "@/components/shared/page-hero";
import { SectionContainer } from "@/components/shared/section-container";
import { ContactForm } from "@/components/features/contact/contact-form";
import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Liên Hệ Miền Trung Chill - Hỗ Trợ & Hoạt Động | Miền Trung Chill",
  description:
    "Liên hệ với Miền Trung Chill để đặt hàng đặc sản, hỏi thăm địa điểm, hoặc kết nối hợp tác. Chúng mình luôn sẵn sàng lắng nghe bạ ở Cẩm Lệ, Đà Nẵng.",
  alternates: {
    canonical: "https://mientrungchill.vn/lien-he",
  },
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        title="Liên hệ với chúng tôi"
        subtitle="Chúng mình luôn sẵn sàng lắng nghe và hỗ trợ bạn"
        gradient="ocean"
        showBreadcrumb
      />

      <SectionContainer background="beige">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-black text-gray-900 mb-8">
              Thông tin liên hệ
            </h2>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-sunset rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                  <a
                    href="mailto:hello@mientrungchill.vn"
                    className="text-[#1E90FF] hover:text-[#FF6B35] transition-colors"
                  >
                    hello@mientrungchill.vn
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-ocean rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Điện thoại</h3>
                  <a
                    href="tel:+84123456789"
                    className="text-[#1E90FF] hover:text-[#FF6B35] transition-colors"
                  >
                    +84 123 456 789
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-tropical rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Địa chỉ</h3>
                  <p className="text-gray-600">Cẩm Lệ, Đà Nẵng, Việt Nam</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4">
                Theo dõi chúng mình
              </h3>
              <div className="flex gap-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white border-2 border-gray-200 hover:border-[#1E90FF] rounded-full flex items-center justify-center transition-colors group"
                >
                  <Facebook className="w-6 h-6 text-gray-600 group-hover:text-[#1E90FF]" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white border-2 border-gray-200 hover:border-[#FF6B35] rounded-full flex items-center justify-center transition-colors group"
                >
                  <Instagram className="w-6 h-6 text-gray-600 group-hover:text-[#FF6B35]" />
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="mt-12 rounded-3xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122759.77834881948!2d108.13652!3d16.0544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x314219c792252a13%3A0x1df0cb4b86727e06!2zQ-G6qW0gTOG7hywgxJDDoCBO4bq1bmcsIFZp4buHdCBOYW0!5e0!3m2!1svi!2s!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-black text-gray-900 mb-8">
              Gửi tin nhắn
            </h2>
            <ContactForm />
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
