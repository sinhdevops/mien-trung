import { PageHero } from "@/components/shared/page-hero";
import { SectionContainer } from "@/components/shared/section-container";
import { LocationCard } from "@/components/features/locations/location-card";
import { locations, locationCategories } from "@/data/mock-data";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Địa Điểm Ăn Uống & Check-in Chill Tại Đà Nẵng | Miền Trung Chill",
  description:
    "Danh sách những quán cafe đẹp, quán ăn ngon và điểm check-in cực phẩm tại Đà Nẵng. Khám phá vibe địa phương cùng Miền Trung Chill.",
  keywords: [
    "cafe đẹp Đà Nẵng",
    "quán ăn ngon Đà Nẵng",
    "check-in Đà Nẵng",
    "địa điểm chill Đà Nẵng",
  ],
  alternates: {
    canonical: "https://mientrungchill.vn/dia-diem",
  },
};

export default function LocationsPage() {
  const featuredLocations = locations.filter((loc) => loc.featured);
  const regularLocations = locations.filter((loc) => !loc.featured);

  return (
    <div>
      <PageHero
        title="Địa điểm ăn uống & check-in"
        subtitle="Những nơi chill nhất cho giới trẻ Đà Nẵng"
        gradient="tropical"
        showBreadcrumb
      />

      <SectionContainer background="white">
        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            <button className="px-6 py-3 gradient-sunset text-white rounded-full font-bold shadow-lg">
              Tất cả
            </button>
            {locationCategories.map((category) => (
              <button
                key={category.id}
                className="px-6 py-3 bg-white text-gray-700 hover:bg-[#1E90FF] hover:text-white rounded-full font-medium border border-gray-200 transition-colors"
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Locations */}
        {featuredLocations.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl font-black text-gray-900 mb-8">Nổi bật</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredLocations.map((location) => (
                <LocationCard key={location.id} location={location} />
              ))}
            </div>
          </div>
        )}

        {/* All Locations */}
        <div>
          <h2 className="text-2xl font-black text-gray-900 mb-8">
            Tất cả địa điểm
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularLocations.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
