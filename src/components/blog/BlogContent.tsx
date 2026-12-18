"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Clock,
  ArrowUpRight,
  X,
  Check,
} from "lucide-react";
import { useContactModal } from "@/context/ContactModalContext";
import { BLOG_POSTS, type BlogPost } from "@/data/blogs";

export default function BlogContent() {
  const [selectedCategory, setSelectedCategory] = useState("ALL ARTICLES");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"latest" | "readTime">("latest");
  const { openContactModal } = useContactModal();

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(BLOG_POSTS.map((post) => post.category.toUpperCase())));
    return ["ALL ARTICLES", ...unique];
  }, []);

  const featuredArticle: BlogPost | undefined = useMemo(() => {
    return BLOG_POSTS.find((post) => post.featured) || BLOG_POSTS[0];
  }, []);

  const isFiltering =
    selectedCategory !== "ALL ARTICLES" || searchQuery.trim().length > 0;

  // When filtering/searching, search across all posts; otherwise show non-featured posts in grid
  const filteredArticles = useMemo(() => {
    const pool = isFiltering
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.id !== featuredArticle?.id);

    return pool
      .filter((article) => {
        const matchesCategory =
          selectedCategory === "ALL ARTICLES" ||
          article.category.toUpperCase() === selectedCategory.toUpperCase();

        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !query ||
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.subCategory.toLowerCase().includes(query) ||
          article.category.toLowerCase().includes(query) ||
          article.primaryKeyword.toLowerCase().includes(query) ||
          article.secondaryKeywords.some((kw) => kw.toLowerCase().includes(query));

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortOrder === "readTime") {
          return parseInt(a.readTime) - parseInt(b.readTime);
        }
        return 0;
      });
  }, [selectedCategory, searchQuery, sortOrder, isFiltering, featuredArticle]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) return;
    setNewsletterStatus("loading");
    setTimeout(() => {
      setNewsletterStatus("success");
      setNewsletterEmail("");
    }, 800);
  };

  return (
    <div className="w-full bg-[#FFFFFF] text-[#111827] font-sans antialiased selection:bg-[#111827] selection:text-white pt-20 md:pt-24">
      {/* SECTION 1: EDITORIAL HEADER */}
      <section className="w-full border-b border-[#F3F4F6] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pt-12 md:pt-16 pb-12 flex flex-col items-start gap-8">
          <div className="flex flex-col items-start gap-4 max-w-[896px]">
            <h1 className="font-sans font-normal text-[48px] sm:text-[54px] lg:text-[60px] leading-[1] tracking-[-1.5px] text-[#111827]">
              Blogs
            </h1>
            <p className="font-sans font-normal text-[17px] sm:text-[20px] leading-[28px] text-[#6B7280] max-w-[672px]">
              Clear insights, real-world lessons, and practical perspectives on building websites, software, and brands that drive real growth.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="w-full pt-6 border-t border-[#F3F4F6] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="relative w-full lg:w-[271px] shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-[13.5px] h-[13.5px] text-[#9CA3AF] pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, topics, keywords..."
                className="w-full h-[33px] bg-[#F9FAFB] border border-[#E5E7EB] rounded-[6px] pl-9 pr-3 text-[12px] leading-[15px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#111827]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 w-full lg:w-auto">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`h-[30px] px-3.5 py-1.5 rounded-full text-[12px] font-sans font-normal uppercase tracking-[0.6px] leading-[16px] whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#111827] text-white border border-[#111827] shadow-xs"
                        : "bg-white text-[#4B5563] border border-[#E5E7EB] hover:border-[#111827] hover:text-[#111827]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: LEAD FEATURED ARTICLE (shown when not actively filtering/searching) */}
      {!isFiltering && featuredArticle && (
        <section className="w-full bg-white py-12">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24">
            <Link
              href={`/blog/${featuredArticle.slug}`}
              className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-[12px] overflow-hidden flex flex-col lg:flex-row lg:items-stretch shadow-xs hover:shadow-md transition-all duration-300 group cursor-pointer"
            >
              {/* Featured Visual */}
              <div className="relative w-full lg:w-[60%] aspect-[1200/630] shrink-0 bg-[#F3F4F6] overflow-hidden">
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  fill
                  priority
                  unoptimized
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>

              {/* Content Narrative */}
              <div className="w-full lg:w-[40%] p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-5 bg-white">
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-3">
                    <span className="bg-[#F3F4F6] text-[#374151] px-2.5 py-0.5 rounded-[4px] text-[12px] leading-[16px] font-sans uppercase font-normal tracking-wide">
                      {featuredArticle.categoryPill}
                    </span>
                    <div className="flex items-center gap-1 text-[#9CA3AF] text-[12px] leading-[16px]">
                      <Clock className="w-[11px] h-[11px]" />
                      <span className="font-mono">{featuredArticle.readTime}</span>
                    </div>
                  </div>

                  <h2 className="font-sans font-normal text-[22px] sm:text-[25px] lg:text-[27px] leading-[1.25] tracking-[-0.6px] text-[#111827] group-hover:text-black transition-colors">
                    {featuredArticle.title}
                  </h2>

                  <p className="font-sans font-normal text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#6B7280]">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                {/* Author & Action Link Bar */}
                <div className="pt-6 border-t border-[#F3F4F6] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-[36px] h-[36px] rounded-full bg-[#F3F4F6] border border-[#E5E7EB] overflow-hidden shrink-0">
                      <Image
                        src={featuredArticle.author.avatar}
                        alt={featuredArticle.author.name}
                        fill
                        unoptimized
                        className="object-contain p-1.5"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-sans font-medium text-[14px] leading-[14px] text-[#111827]">
                        {featuredArticle.author.name}
                      </span>
                      <span className="font-sans font-normal text-[12px] leading-[15px] text-[#9CA3AF] mt-1 font-mono">
                        {featuredArticle.date}
                      </span>
                    </div>
                  </div>

                  <div className="w-[32px] h-[32px] rounded-full border border-[#D1D5DB] flex items-center justify-center text-[#1F2937] group-hover:bg-[#111827] group-hover:text-white group-hover:border-[#111827] transition-all duration-300">
                    <ArrowUpRight className="w-[14px] h-[14px]" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* SECTION 3: ARTICLE GRID (shown when there are additional posts or active search/filter) */}
      {(isFiltering || filteredArticles.length > 0) && (
        <section className="w-full bg-white py-10">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24">
            <div className="w-full pb-3 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="font-sans font-normal text-[20px] sm:text-[24px] leading-[32px] text-[#111827]">
                {isFiltering ? "Matching Articles" : "Latest Articles"}
              </h3>

              <div className="flex items-center gap-2 text-[12px] leading-[16px]">
                <span className="font-medium text-[#6B7280]">SORT BY:</span>
                <button
                  onClick={() => setSortOrder((prev) => (prev === "latest" ? "readTime" : "latest"))}
                  className="font-medium text-[#111827] underline hover:text-black cursor-pointer uppercase transition-colors"
                >
                  {sortOrder === "latest" ? "LATEST" : "READ TIME"}
                </button>
              </div>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="py-24 text-center flex flex-col items-center justify-center gap-3">
                <p className="text-base text-[#6B7280]">No articles matched your search criteria.</p>
                <button
                  onClick={() => {
                    setSelectedCategory("ALL ARTICLES");
                    setSearchQuery("");
                  }}
                  className="text-xs font-mono uppercase underline text-[#111827] hover:text-black cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
                {filteredArticles.map((article) => (
                  <Link
                    key={article.id}
                    href={`/blog/${article.slug}`}
                    className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300 group cursor-pointer min-h-[439px]"
                  >
                    <div className="flex flex-col">
                      <div className="relative w-full aspect-[1200/630] bg-[#F3F4F6] overflow-hidden">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        />

                        <div className="absolute left-3 top-3 bg-white/95 border border-[#E5E7EB] backdrop-blur-[2px] rounded-[4px] px-2 py-0.5 z-10 shadow-xs">
                          <span className="font-sans font-normal text-[11px] sm:text-[12px] leading-[15px] uppercase text-[#374151]">
                            {article.badge}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col gap-2.5">
                        <div className="flex items-center justify-between text-[12px] leading-[16px] text-[#6B7280]">
                          <span className="font-sans font-normal uppercase tracking-wide">
                            {article.subCategory}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#111827] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>

                        <h4 className="font-sans font-normal text-[16px] leading-[22px] text-[#111827] group-hover:text-black transition-colors line-clamp-2">
                          {article.title}
                        </h4>

                        <p className="font-sans font-normal text-[12px] leading-[20px] text-[#6B7280] line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3 border-t border-[#F3F4F6] flex items-center justify-between bg-white">
                      <div className="flex items-center gap-2.5">
                        <div className="relative w-[24px] h-[24px] rounded-full bg-[#F3F4F6] border border-[#E5E7EB] overflow-hidden shrink-0">
                          <Image
                            src={article.author.avatar}
                            alt={article.author.name}
                            fill
                            unoptimized
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-sans font-normal text-[12px] leading-[12px] text-[#111827]">
                            {article.author.name}
                          </span>
                          <span className="font-sans font-normal text-[11px] sm:text-[12px] leading-[15px] text-[#9CA3AF] font-mono mt-0.5">
                            {article.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 4: MINIMAL NEWSLETTER CALLOUT */}
      <section className="w-full bg-white py-12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24">
          <div className="w-full bg-[#F9FAFB]/70 border border-[#E5E7EB] rounded-[12px] p-6 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-[576px]">
              <h3 className="font-sans font-normal text-[26px] sm:text-[30px] leading-[36px] tracking-[-0.75px] text-[#111827]">
                Subscribe to our blog
              </h3>
              <p className="font-sans font-normal text-[15px] sm:text-[16px] leading-[24px] text-[#4B5563]">
                Practical insights on product strategy, custom software, design systems, and digital growth delivered directly to your inbox.
              </p>
            </div>

            <div className="w-full lg:w-[500.5px] flex flex-col gap-2.5">
              {newsletterStatus === "success" ? (
                <div className="h-[38px] flex items-center gap-2 px-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-[4px] text-xs font-mono">
                  <Check className="w-4 h-4" />
                  Thank you! You are now subscribed to the Smrkonova Journal.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-stretch gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="h-[38px] flex-1 bg-[#FFFFFF] border border-[#E5E7EB] rounded-[4px] px-3.5 text-[12px] leading-[15px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#111827] transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={newsletterStatus === "loading"}
                    className="h-[38px] px-5 bg-[#111827] hover:bg-black text-white rounded-[4px] text-[12px] leading-[16px] font-semibold flex items-center justify-center tracking-wide transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {newsletterStatus === "loading" ? "Subscribing..." : "Subscribe"}
                  </button>
                </form>
              )}
              <span className="font-sans font-normal text-[10px] leading-[15px] uppercase text-[#9CA3AF] tracking-wide">
                BY SUBSCRIBING YOU ACCEPT SMRKONOVA DATA TERMS AND CONDITIONS
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONVERSION CALL TO ACTION */}
      <section className="w-full bg-[#F9FAFB]/50 border-t border-[#E5E7EB] py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24">
          <div className="max-w-[896px] mx-auto flex flex-col items-center text-center gap-6">
            <div className="bg-white border border-[#E5E7EB] rounded-full px-3 py-1 shadow-xs">
              <span className="font-sans font-normal text-[12px] leading-[15px] uppercase tracking-[0.5px] text-[#4B5563]">
                READY TO BUILD A SYSTEM THAT CONVERTS?
              </span>
            </div>

            <h2 className="font-sans font-normal text-[36px] sm:text-[44px] lg:text-[48px] leading-[1.05] tracking-[-1.2px] text-[#111827] max-w-[896px]">
              Turn visitors into real business conversations.
            </h2>

            <p className="font-sans font-normal text-[16px] sm:text-[18px] leading-[28px] text-[#6B7280] max-w-[672px]">
              From business websites and custom software to healthcare platforms and brand strategy, we build digital systems designed for measurable growth.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => openContactModal()}
                className="w-full sm:w-auto h-[38px] px-6 bg-[#111827] hover:bg-black text-white rounded-[4px] text-[12px] leading-[16px] font-medium uppercase tracking-[0.6px] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
              >
                SCHEDULE STUDIO DISCOVERY
              </button>

              <Link
                href="/projects"
                className="w-full sm:w-auto h-[38px] px-6 bg-white hover:bg-[#F9FAFB] text-[#374151] border border-[#E5E7EB] rounded-[4px] text-[12px] leading-[16px] font-medium uppercase tracking-[0.6px] flex items-center justify-center transition-colors shadow-xs"
              >
                VIEW CASE STUDIES
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
