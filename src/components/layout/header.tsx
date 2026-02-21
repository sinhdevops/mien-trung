"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import Image from "next/image";

const navItems = [
  { label: "Đặc sản", href: "/dac-san" },
  { label: "Blog", href: "/blog" },
  { label: "Địa điểm ăn", href: "/dia-diem" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center space-x-2 aspect-square"
          aria-label="Trang chủ Miền Trung Chill"
        >
          <Image
            src="/statics/images/logo.png"
            alt="Logo"
            width={100}
            height={100}
            className="object-contain"
          />
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`font-medium hover:text-decoration-underline transition-colors drop-shadow-sm ${isScrolled ? "text-gray-600" : "text-white"}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-4 ml-4">
            <button aria-label="Tìm kiếm bài viết">
              <Search
                className={`w-5 h-5 cursor-pointer drop-shadow-sm ${isScrolled ? "text-gray-600" : "text-white"}`}
              />
            </button>
            <Link
              href="/cart"
              className="relative cursor-pointer"
              aria-label="Giỏ hàng có 2 món"
            >
              <ShoppingBag
                className={`w-5 h-5 drop-shadow-sm ${isScrolled ? "text-gray-600" : "text-white"}`}
              />
              <span className="absolute -top-2 -right-2 bg-[#FF6B35] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                2
              </span>
            </Link>
          </div>
        </div>

        <div className="md:hidden flex items-center space-x-4">
          {/* <Link href="/cart" aria-label="Giỏ hàng">
            <ShoppingBag
              className={`w-5 h-5 ${isScrolled ? "text-gray-600" : "text-white"}`}
            />
          </Link> */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Đóng menu" : "Mở menu"}
          >
            {isMobileMenuOpen ? (
              <X
                className={`w-6 h-6 ${isScrolled ? "text-gray-800" : "text-white"}`}
              />
            ) : (
              <Menu
                className={`w-6 h-6 ${isScrolled ? "text-gray-800" : "text-white"}`}
              />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col space-y-4 animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-gray-700 text-lg font-medium border-b border-gray-100 pb-2 hover:text-[#FF6B35]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
