import { Location, LOCATIONS } from "@/constants";
import { MapPin } from "lucide-react";
import React from "react";
import Image from "next/image";

interface LocationCardProps {
  location: Location;
}

export const LocationCard: React.FC<LocationCardProps> = ({ location }) => {
  return (
    <div className="group relative h-[500px] rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl transition-all duration-700 hover:-translate-y-2">
      <Image
        src={location.image}
        alt={location.name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover group-hover:scale-110 transition-transform duration-1000"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-10 w-full">
        <span className="inline-block bg-[#FF6B35] text-white text-[10px] font-black px-4 py-1.5 rounded-xl mb-4 uppercase tracking-widest">
          {location.tag}
        </span>
        <h3 className="text-white text-3xl font-black mb-3">{location.name}</h3>
        <p className="text-white/80 text-sm leading-relaxed line-clamp-2 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
          {location.description}
        </p>
      </div>
      <div className="absolute top-8 right-8 p-4 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[1.5rem] text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-75 group-hover:scale-100 shadow-2xl">
        <MapPin className="w-6 h-6" />
      </div>
    </div>
  );
};

export const LocationSection: React.FC = () => {
  return (
    <section
      id="địa-điểm-ăn"
      className="py-24 bg-[#F8FAFC] relative overflow-hidden"
    >
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#1E90FF]/10 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#FF6B35]/10 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">
              Địa điểm <span className="text-[#FF6B35]">chill</span> cho giới
              trẻ
            </h2>
            <p className="text-gray-500 text-lg">
              Tổng hợp những quán xá, góc check-in mang đúng hơi thở người Đà
              Nẵng.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LOCATIONS.map((loc) => (
            <LocationCard key={loc.id} location={loc} />
          ))}
        </div>
      </div>
    </section>
  );
};
