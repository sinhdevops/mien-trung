import React from "react";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import type { BlogPost } from "@/types";
import Image from "next/image";

interface BlogGridCardProps {
  post: BlogPost;
}

export const BlogGridCard: React.FC<BlogGridCardProps> = ({ post }) => {
  return (
    <article className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#1E90FF]/30 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={post.featuredImage || "/images/placeholder-blog.jpg"}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-[#1E90FF] text-white text-[9px] font-black px-3 py-1 rounded-xl uppercase tracking-widest shadow-lg">
            {post.category.name}
          </span>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col grow">
        {/* Date & read time */}
        <div className="flex items-center gap-2 text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-3">
          <Clock className="w-3 h-3" />
          <span>{new Date(post.publishedAt).toLocaleDateString("vi-VN")}</span>
          {post.readTime && (
            <>
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              <span>{post.readTime} phút đọc</span>
            </>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-black text-gray-900 leading-snug group-hover:text-[#1E90FF] transition-colors line-clamp-2 mb-2 grow">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4 opacity-80">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
          {/* Author */}
          {post.author && (
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-linear-to-br from-[#1E90FF] to-[#FF6B35] flex items-center justify-center text-white text-[10px] font-black">
                {post.author.name?.charAt(0) || "A"}
              </div>
              <span className="text-xs text-gray-500 font-medium truncate max-w-[80px]">
                {post.author.name}
              </span>
            </div>
          )}
          <Link
            href={`/blog/${post.slug}`}
            className="flex items-center gap-1 text-[#1E90FF] font-black text-xs uppercase tracking-wider group/btn"
          >
            Đọc
            <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </article>
  );
};
