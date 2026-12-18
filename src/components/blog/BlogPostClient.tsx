"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Clock, Share2 } from "lucide-react";
import type { BlogPost } from "@/data/blogs";
import BlogBlocks from "@/components/blog/BlogBlocks";
import { useContactModal } from "@/context/ContactModalContext";

export default function BlogPostClient({ post }: { post: BlogPost }) {
  const { openContactModal } = useContactModal();
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className="w-full bg-white text-[#111827] font-sans antialiased pt-24 md:pt-32 pb-20">
      <div className="max-w-[920px] mx-auto px-6 sm:px-10">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6B7280] hover:text-[#111827] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Blogs
        </Link>

        {/* Meta badge & read time */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="bg-[#F3F4F6] text-[#374151] px-2.5 py-0.5 rounded-[4px] text-[12px] leading-[16px] uppercase tracking-wide">
            {post.categoryPill}
          </span>
          <div className="flex items-center gap-1 text-[#9CA3AF] text-[12px] font-mono">
            <Clock className="w-3 h-3" />
            <span>{post.readTime}</span>
          </div>
          <span className="text-[#9CA3AF] text-[12px] font-mono uppercase">
            • {post.date}
          </span>
        </div>

        {/* Title & Excerpt */}
        <h1 className="font-sans font-normal text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.12] tracking-[-1px] text-[#111827] mb-5">
          {post.title}
        </h1>
        <p className="font-sans font-normal text-[17px] sm:text-[19px] leading-[1.6] text-[#6B7280] mb-8">
          {post.metaDescription}
        </p>

        {/* Author & Share bar */}
        <div className="py-4 border-y border-[#E5E7EB] flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-full bg-[#F3F4F6] border border-[#E5E7EB] overflow-hidden shrink-0 p-1.5">
              <Image
                src={post.author.avatar}
                alt={post.author.name}
                fill
                unoptimized
                className="object-contain p-1.5"
              />
            </div>
            <div>
              <div className="text-sm font-medium text-[#111827]">{post.author.name}</div>
              <div className="text-xs text-[#6B7280]">{post.author.role}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3.5 py-1.5 border border-[#E5E7EB] rounded-full text-xs font-mono uppercase text-[#374151] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                Share
              </>
            )}
          </button>
        </div>

        {/* Cover Image */}
        <div className="relative w-full aspect-[1200/630] rounded-[12px] overflow-hidden bg-[#F3F4F6] border border-[#E5E7EB] mb-10">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            unoptimized
            className="object-cover"
          />
        </div>

        {/* Article Body */}
        <BlogBlocks blocks={post.blocks} />

        {/* CTA Callout Box */}
        <div className="mt-12 p-6 sm:p-8 bg-[#F9FAFB] rounded-[12px] border border-[#E5E7EB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-medium text-base text-[#111827]">
              Need a website built to turn visitors into enquiries?
            </h3>
            <p className="text-sm text-[#6B7280] mt-1">
              Let’s talk about what’s happening between the visit and the conversation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openContactModal()}
            className="px-5 py-2.5 bg-[#111827] text-white rounded-[4px] text-xs font-medium uppercase tracking-wider hover:bg-black whitespace-nowrap cursor-pointer transition-colors"
          >
            TALK TO OUR TEAM
          </button>
        </div>
      </div>
    </article>
  );
}
