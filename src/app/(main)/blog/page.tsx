import { PageHero } from "@/components/shared/page-hero";
import { SectionContainer } from "@/components/shared/section-container";
import { BlogCard } from "@/components/features/home/blog-card";
import { BlogGridCard } from "@/components/features/blog/blog-grid-card";
import { BlogSidebar } from "@/components/features/blog/blog-sidebar";
import { blogPosts, blogCategories } from "@/data/mock-data";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Trải Nghiệm Đà Nẵng - Ăn Gì, Chơi Đâu Chill | Miền Trung Chill",
  description:
    "Chia sẻ kinh nghiệm du lịch Đà Nẵng, review quán ăn ngon, địa điểm check-in chill nhất cho giới trẻ. Những câu chuyện thật về con người và văn hóa Cẩm Lệ.",
  keywords: [
    "review Đà Nẵng",
    "địa điểm ăn uống Đà Nẵng",
    "check-in Đà Nẵng",
    "du lịch Cẩm Lệ",
    "văn hóa Đà Nẵng",
  ],
  alternates: {
    canonical: "https://mientrungchill.vn/blog",
  },
};

export default function BlogPage() {
  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <div>
      <PageHero
        title="Câu chuyện chill miền Trung"
        subtitle="Du lịch, ẩm thực, con người - Những trải nghiệm chân thật từ Đà Nẵng"
        gradient="ocean"
        showBreadcrumb
      />

      <SectionContainer background="beige">
        {/* Featured Posts - giữ nguyên 2 cột lớn */}

        {/* Main Content with Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Blog Posts - grid 3 cột compact */}
          <div className="lg:col-span-3">
            {featuredPosts.length > 0 && (
              <div className="mb-16">
                <h2 className="text-3xl font-black text-gray-900 mb-8">
                  Nổi bật
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {featuredPosts.map((post) => (
                    <BlogCard key={post.id} post={post} featured />
                  ))}
                </div>
              </div>
            )}
            <h2 className="text-2xl font-black text-gray-900 mb-8">
              Tất cả bài viết
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {regularPosts.map((post) => (
                <BlogGridCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <BlogSidebar
              categories={blogCategories}
              recentPosts={blogPosts.slice(0, 5)}
            />
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}
