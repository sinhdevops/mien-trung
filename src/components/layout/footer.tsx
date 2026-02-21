import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Twitter, ArrowRight } from "lucide-react";
import Image from "next/image";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0D12] text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-5">
          <div className="col-span-1 md:col-span-1">
            <Link
              href="/"
              className="flex items-center"
              aria-label="Trang chủ Miền Trung Chill"
            >
              <Image
                src="/statics/images/logo.png"
                alt="Logo"
                width={150}
                height={150}
                className="object-contain"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs font-medium">
              Nơi chia sẻ những giá trị văn hóa, ẩm thực và trải nghiệm sống
              chân thật tại dải đất miền Trung nắng gió. Kết nối cộng đồng yêu
              Đà Nẵng.
            </p>
            <div
              className="flex space-x-5"
              role="navigation"
              aria-label="Mạng xã hội"
            >
              <a
                href="#"
                className="p-3 bg-white/5 rounded-2xl hover:bg-[#FF6B35] transition-all duration-300 hover:-translate-y-1"
                aria-label="Facebook Miền Trung Chill"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 rounded-2xl hover:bg-[#FF6B35] transition-all duration-300 hover:-translate-y-1"
                aria-label="Instagram Miền Trung Chill"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 rounded-2xl hover:bg-[#FF6B35] transition-all duration-300 hover:-translate-y-1"
                aria-label="Twitter Miền Trung Chill"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <nav aria-labelledby="footer-discover">
            <h4
              id="footer-discover"
              className="text-lg font-black mb-8 text-[#FF6B35] uppercase tracking-widest"
            >
              Khám phá
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm font-medium">
              <li>
                <Link
                  href="/dac-san"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-700 mr-3 group-hover:bg-[#FF6B35] transition-colors"></span>{" "}
                  Đặc sản vùng miền
                </Link>
              </li>
              <li>
                <Link
                  href="/dia-diem"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-700 mr-3 group-hover:bg-[#FF6B35] transition-colors"></span>{" "}
                  Địa điểm ăn uống
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-700 mr-3 group-hover:bg-[#FF6B35] transition-colors"></span>{" "}
                  Blog trải nghiệm
                </Link>
              </li>
              <li>
                <Link
                  href="/ve-chung-toi"
                  className="hover:text-white transition-colors flex items-center group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-700 mr-3 group-hover:bg-[#FF6B35] transition-colors"></span>{" "}
                  Về chúng tôi
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-support">
            <h4
              id="footer-support"
              className="text-lg font-black mb-8 text-[#FF6B35] uppercase tracking-widest"
            >
              Hỗ trợ
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm font-medium">
              <li>
                <Link
                  href="/lien-he"
                  className="hover:text-white transition-colors"
                >
                  Liên hệ
                </Link>
              </li>
              <li>
                <Link
                  href="/hop-tac"
                  className="hover:text-white transition-colors"
                >
                  Liên hệ hợp tác
                </Link>
              </li>
              <li>
                <Link
                  href="/dieu-khoan"
                  className="hover:text-white transition-colors"
                >
                  Điều khoản
                </Link>
              </li>
              <li>
                <Link
                  href="/bao-mat"
                  className="hover:text-white transition-colors"
                >
                  Bảo mật
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h4 className="text-lg font-black mb-8 text-[#FF6B35] uppercase tracking-widest">
              Bản tin Chill
            </h4>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed font-medium">
              Nhận ngay top địa điểm chill nhất và mã giảm giá đặc sản mỗi tuần.
            </p>
            <form className="relative">
              <input
                type="email"
                placeholder="Email của bạn..."
                aria-label="Đăng ký nhận bản tin"
                className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 px-6 text-sm focus:outline-none focus:border-[#FF6B35] focus:bg-white/10 transition-all font-medium"
              />
              <button
                className="absolute right-2 top-2 p-3 bg-[#FF6B35] rounded-xl hover:bg-[#e85a2a] transition-colors shadow-lg shadow-[#FF6B35]/20"
                aria-label="Gửi đăng ký"
              >
                <ArrowRight className="w-5 h-5 text-white" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-[10px] uppercase tracking-[0.2em] font-black">
          <p>© 2026 Miền Trung Chill. Một dự án bởi Local Vibe Creative.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <Link
              href="/dieu-khoan"
              className="hover:text-white transition-colors"
            >
              Điều khoản
            </Link>
            <Link
              href="/bao-mat"
              className="hover:text-white transition-colors"
            >
              Bảo mật
            </Link>
            <a
              href="/sitemap.xml"
              className="hover:text-white transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
