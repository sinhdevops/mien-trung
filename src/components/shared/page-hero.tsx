import React from "react";
import Link from "next/link";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  gradient?: "ocean" | "sunset" | "beach" | "tropical";
  showBreadcrumb?: boolean;
}

export function PageHero({
  title,
  subtitle,
  backgroundImage,
  gradient = "sunset",
  showBreadcrumb = false,
}: PageHeroProps) {
  const gradientClass = `gradient-${gradient}`;

  const breadcrumbJsonLd = showBreadcrumb
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Trang chủ",
            item: "https://mientrungchill.vn",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: title,
          },
        ],
      }
    : null;

  return (
    <section
      className={`relative py-24 md:py-32 ${gradientClass} text-white overflow-hidden`}
      style={
        backgroundImage
          ? {
              backgroundImage: `linear-gradient(rgba(30, 144, 255, 0.7), rgba(255, 107, 53, 0.7)), url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {/* Breadcrumb structured data */}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}

      {/* Decorative pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        {showBreadcrumb && (
          <nav aria-label="Đường dẫn" className="mb-6 text-sm text-white/80">
            <ol className="flex items-center">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li className="mx-2" aria-hidden="true">
                /
              </li>
              <li aria-current="page">
                <span className="text-white font-medium">{title}</span>
              </li>
            </ol>
          </nav>
        )}

        <h1 className="text-4xl md:text-6xl font-black mb-6 drop-shadow-lg">
          {title}
        </h1>

        {subtitle && (
          <p className="text-xl md:text-2xl text-white/95 max-w-3xl font-medium leading-relaxed drop-shadow-sm">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
