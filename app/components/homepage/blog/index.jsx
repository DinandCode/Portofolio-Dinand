"use client";

// @flow strict
import { useState } from "react";
import BlogCard from "./blog-card";
import { blogsData } from "@/utils/data/blogs";

function Blog() {
  const ITEMS_PER_PAGE = 3;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(blogsData.length / ITEMS_PER_PAGE);

  const currentBlogs = blogsData
    .filter(blog => blog?.cover_image)
    .slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    );

  return (
    <div
      id="blogs"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
    >
      {/* Background Blur */}
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-1/2 -translate-x-1/2 blur-3xl opacity-20" />

      {/* Gradient Line */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4 h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
      </div>

      {/* Section Title */}
      <div className="flex justify-center my-6 lg:py-8">
        <div className="flex items-center">
          <span className="w-16 md:w-24 h-[2px] bg-[#1a1443]" />
          <span className="bg-[#1a1443] text-white px-5 py-2 text-lg md:text-xl rounded-md uppercase tracking-widest">
            Articles & Blogs
          </span>
          <span className="w-16 md:w-24 h-[2px] bg-[#1a1443]" />
        </div>
      </div>

      {/* Blog Grid */}
      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-4
        md:gap-6
        lg:gap-8
      ">
        {currentBlogs.map((blog, i) => (
          <BlogCard blog={blog} key={i} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, index) => {
            const page = index + 1;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`
                  px-4 py-2 rounded-md text-sm font-medium transition
                  ${
                    currentPage === page
                      ? "bg-violet-600 text-white"
                      : "bg-[#1a1443] text-gray-300 hover:bg-violet-500 hover:text-white"
                  }
                `}
              >
                {page}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Blog;
