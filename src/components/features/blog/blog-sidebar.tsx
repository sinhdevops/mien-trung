"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { BlogCategory, BlogPost } from "@/types";
import Link from "next/link";
import Image from "next/image";

interface BlogSidebarProps {
  categories: BlogCategory[];
  recentPosts: BlogPost[];
}

export function BlogSidebar({ categories, recentPosts }: BlogSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-8">
      {/* Search */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4">Tìm kiếm</h3>
        <div className="relative">
          <input
            type="text"
            placeholder="Tìm bài viết..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#FF6B35] transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4">Danh mục</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/blog?category=${category.slug}`}
              className="flex items-center justify-between text-gray-700 hover:text-[#FF6B35] transition-colors group"
            >
              <span className="font-medium">{category.name}</span>
              <span className="w-6 h-6 bg-gray-100 group-hover:bg-[#FF6B35] group-hover:text-white rounded-full flex items-center justify-center text-xs font-bold transition-colors">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Posts */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4">Bài viết gần đây</h3>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="flex gap-3 group"
            >
              <Image
                src={post.featuredImage || "/images/placeholder-blog.jpg"}
                alt={post.title}
                width={64}
                height={64}
                className="w-16 h-16 object-cover rounded-lg shrink-0"
              />
              <div className="grow min-w-0">
                <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#FF6B35] transition-colors line-clamp-2 mb-1">
                  {post.title}
                </h4>
                <p className="text-xs text-gray-500">
                  {new Date(post.publishedAt).toLocaleDateString("vi-VN")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Popular Tags */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-900 mb-4">Tags phổ biến</h3>
        <div className="flex flex-wrap gap-2">
          {[
            "Đà Nẵng",
            "Ẩm thực",
            "Du lịch",
            "Đặc sản",
            "Check-in",
            "Giới trẻ",
            "Cẩm Lệ",
            "Biển",
          ].map((tag) => (
            <Link
              key={tag}
              href={`/blog?tag=${tag}`}
              className="px-3 py-1.5 bg-gray-100 hover:bg-[#1E90FF] hover:text-white text-gray-700 rounded-full text-sm font-medium transition-colors"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
