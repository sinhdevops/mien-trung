import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MainLayout } from "@/components/layout/main-layout";
import Script from "next/script";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: "Miền Trung Chill - Đặc sản & Trải nghiệm Đà Nẵng Chân Thật",
  description:
    "Khám phá đặc sản miền Trung chính gốc (mực rim me, chả bò, bánh khô mè), địa điểm ăn uống chill cho giới trẻ, và câu chuyện văn hóa Đà Nẵng. Ship toàn quốc từ Cẩm Lệ.",
  keywords: [
    "đặc sản Đà Nẵng",
    "mực rim me Đà Nẵng",
    "chả bò Đà Nẵng",
    "bánh khô mè Cẩm Lệ",
    "địa điểm chill Đà Nẵng",
    "du lịch Đà Nẵng tự túc",
  ],
  authors: [{ name: "Văn Sinh" }],
  creator: "Miền Trung Chill",
  publisher: "Miền Trung Chill",
  alternates: {
    canonical: "https://mientrungchill.vn",
  },
  openGraph: {
    title: "Miền Trung Chill - Đặc sản & Trải nghiệm Đà Nẵng Chân Thật",
    description:
      "Khám phá đặc sản miền Trung chính gốc, địa điểm ăn uống chill cho giới trẻ, và câu chuyện văn hóa Đà Nẵng",
    url: "https://mientrungchill.vn",
    siteName: "Miền Trung Chill",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Miền Trung Chill - Đặc sản & Trải nghiệm Đà Nẵng",
    description: "Khám phá đặc sản và địa điểm chill nhất Đà Nẵng",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Miền Trung Chill",
    image: "https://mientrungchill.vn/images/og-image.jpg",
    "@id": "https://mientrungchill.vn",
    url: "https://mientrungchill.vn",
    telephone: "+84000000000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Cẩm Lệ",
      addressLocality: "Đà Nẵng",
      addressRegion: "Miền Trung",
      postalCode: "550000",
      addressCountry: "VN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 16.02,
      longitude: 108.2,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "22:00",
    },
  };

  return (
    <html lang="vi">
      <body
        className={`${inter.className} antialiased min-h-screen flex flex-col bg-gray-50`}
      >
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MainLayout>
          <main className="">{children}</main>
        </MainLayout>
      </body>
    </html>
  );
}
