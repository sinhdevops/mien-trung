import React from "react";
import Link from "next/link";
import { Clock, ArrowRight, Facebook } from "lucide-react";
import type { BlogPost } from "@/types";
import Image from "next/image";

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({
  post,
  featured = false,
}) => {
  return (
    <article
      className={`group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-[#1E90FF]/20 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 ${featured ? "md:col-span-2" : ""}`}
    >
      <div className={`relative ${featured ? "h-96" : "h-72"} overflow-hidden`}>
        <Image
          src={post.featuredImage || "/images/placeholder-blog.jpg"}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-in-out"
        />
        <div className="absolute top-6 left-6 z-10">
          <span className="bg-[#1E90FF] text-white text-[10px] font-black px-4 py-2 rounded-2xl uppercase tracking-widest shadow-xl">
            {post.category.name}
          </span>
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div className="p-10 grow flex flex-col">
        <div className="flex items-center gap-3 text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">
          <div className="w-1 h-1 rounded-full bg-[#1E90FF]"></div>
          <Clock className="w-3.5 h-3.5" />
          <span>{new Date(post.publishedAt).toLocaleDateString("vi-VN")}</span>
        </div>
        <div className="grow">
          <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-5 leading-tight group-hover:text-[#1E90FF] transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-gray-500 text-base leading-relaxed line-clamp-3 mb-8 opacity-80">
            {post.excerpt}
          </p>
        </div>
        <div className="pt-8 border-t border-gray-50 mt-auto flex items-center justify-between">
          <Link
            href={`/blog/${post.slug}`}
            className="flex items-center gap-2 text-[#1E90FF] font-black text-sm uppercase tracking-widest group/btn"
          >
            Đọc bài viết
            <ArrowRight className="w-5 h-5 transform group-hover/btn:translate-x-2 transition-transform duration-300" />
          </Link>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-[#1E90FF] transition-colors">
              <Facebook className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
