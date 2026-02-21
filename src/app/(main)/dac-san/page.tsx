import { PageHero } from "@/components/shared/page-hero";
import { SectionContainer } from "@/components/shared/section-container";
import { SpecialtiesClient } from "@/components/features/products/specialties-client";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đặc sản Đà Nẵng Chính Gốc - Mua Quà Miền Trung | Miền Trung Chill",
  description:
    "Tổng hợp đặc sản Đà Nẵng làm quà: Mực rim me Sơn Trà, Chả bò Bà Hường, Bánh khô mè Cẩm Lệ. Sản phẩm chọn lọc, chất lượng cao, ship toàn quốc.",
  keywords: [
    "đặc sản Đà Nẵng làm quà",
    "mực rim me Đà Nẵng",
    "chả bò Đà Nẵng",
    "bánh khô mè Cẩm Lệ",
    "mua quà Đà Nẵng",
  ],
  alternates: {
    canonical: "https://mientrungchill.vn/dac-san",
  },
};

export default function ProductsPage() {
  return (
    <div>
      <PageHero
        title="Đặc sản miền Trung"
        subtitle="Ship toàn quốc từ Đà Nẵng - Hương vị chân thật từ biển cả"
        gradient="sunset"
        showBreadcrumb
      />

      <SectionContainer background="beige">
        <SpecialtiesClient />
      </SectionContainer>
    </div>
  );
}
