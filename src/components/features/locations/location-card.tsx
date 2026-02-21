import React from "react";
import { MapPin, Clock, DollarSign, ExternalLink } from "lucide-react";
import type { Location } from "@/types";
import Link from "next/link";
import Image from "next/image";

interface LocationCardProps {
  location: Location;
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={location.photos[0] || "/images/placeholder-location.jpg"}
          alt={location.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-gray-900">
            {location.category.name}
          </span>
        </div>
        {location.featured && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1.5 bg-[#FF6B35] rounded-full text-xs font-bold text-white">
              Nổi bật
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#FF6B35] transition-colors">
          {location.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {location.shortDescription}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-[#1E90FF] shrink-0 mt-0.5" />
            <span className="line-clamp-1">{location.address}</span>
          </div>
          {location.openingHours && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4 text-[#1E90FF] shrink-0" />
              <span>{location.openingHours}</span>
            </div>
          )}
          {location.priceRange && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <DollarSign className="w-4 h-4 text-[#1E90FF] shrink-0" />
              <span>{location.priceRange}</span>
            </div>
          )}
        </div>

        {location.tags && location.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {location.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <Link
            href={`/dia-diem/${location.slug}`}
            className="flex-1 px-4 py-2.5 gradient-sunset text-white rounded-xl hover:shadow-lg transition-all duration-300 font-bold text-center text-sm"
          >
            Xem chi tiết
          </Link>
          {location.coordinates && (
            <a
              href={`https://www.google.com/maps?q=${location.coordinates.lat},${location.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-white border-2 border-[#1E90FF] text-[#1E90FF] rounded-xl hover:bg-[#1E90FF] hover:text-white transition-all duration-300 font-bold flex items-center gap-1"
            >
              <MapPin className="w-4 h-4" />
            </a>
          )}
        </div>

        {location.relatedProducts && location.relatedProducts.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-2">Đặc sản liên quan:</p>
            <Link
              href="/dac-san"
              className="text-xs text-[#1E90FF] hover:text-[#FF6B35] font-medium flex items-center gap-1"
            >
              Xem đặc sản tương tự
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
