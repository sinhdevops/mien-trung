
import { blogPosts } from '@/data/mock-data';
import React from 'react';
import Link from 'next/link';
import { BlogCard } from './blog-card';

export const BlogSection: React.FC = () => {
  const featuredBlogs = blogPosts.filter(p => p.featured).slice(0, 3);

  return (
    <section id="home-blog" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-[#1E90FF]/10 text-[#1E90FF] text-xs font-black uppercase tracking-widest rounded-full mb-6">
            Góc tâm tình
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Chill với câu chuyện <br/> <span className="text-[#1E90FF]">miền Trung</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl leading-relaxed">
            Du lịch, ẩm thực, con người và những góc nhìn thật nhất về nhịp sống Đà Thành qua lăng kính của người bản địa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {featuredBlogs.map((blog) => (
            <BlogCard key={blog.id} post={blog} />
          ))}
        </div>

        <div className="mt-20 text-center">
           <Link 
             href="/blog" 
             className="inline-block px-12 py-5 bg-gray-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-[#1E90FF] transition-all shadow-xl hover:shadow-[#1E90FF]/20 cursor-pointer"
           >
              Xem tất cả bài viết
           </Link>
        </div>
      </div>
    </section>
  );
};
