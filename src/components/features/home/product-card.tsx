import React from "react";
import { Star, ShoppingBag, ExternalLink } from "lucide-react";
import type { Product } from "@/types";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) / product.originalPrice!) *
          100,
      )
    : 0;

  return (
    <div className="group flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-gray-100">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product.images[0] || "/images/placeholder-product.jpg"}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {hasDiscount && (
          <div className="absolute top-4 left-4 bg-[#FF6B35] text-white px-3 py-1.5 rounded-full text-xs font-bold">
            -{discountPercent}%
          </div>
        )}
        <div className="absolute top-4 right-4">
          <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-current" />
            <span className="text-xs font-bold text-gray-900">
              {product.rating}
            </span>
            <span className="text-xs text-gray-500">
              ({product.reviewCount})
            </span>
          </div>
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="bg-white px-4 py-2 rounded-full text-sm font-bold text-gray-900">
              Hết hàng
            </span>
          </div>
        )}
      </div>

      <div className="p-6 grow flex flex-col">
        <div className="grow">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#FF6B35] transition-colors line-clamp-2">
            {product.name}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
            {product.shortDescription}
          </p>
        </div>

        <div className="space-y-4">
          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-[#FF6B35]">
              {product.price.toLocaleString("vi-VN")}đ
            </span>
            {hasDiscount && (
              <span className="text-sm text-gray-400 line-through">
                {product.originalPrice?.toLocaleString("vi-VN")}đ
              </span>
            )}
          </div>

          {/* Affiliate Links */}
          {product.affiliateLinks.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.affiliateLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 hover:bg-[#1E90FF] text-gray-700 hover:text-white rounded-lg text-xs font-medium transition-colors group/link"
                >
                  <span className="capitalize">{link.platform}</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          )}

          {/* Add to Cart Button */}
          <button
            className="w-full flex items-center justify-center gap-2 px-4 py-3 gradient-sunset text-white rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!product.inStock}
          >
            <ShoppingBag className="w-5 h-5" />
            {product.inStock ? "Mua ngay" : "Hết hàng"}
          </button>
        </div>
      </div>
    </div>
  );
};
