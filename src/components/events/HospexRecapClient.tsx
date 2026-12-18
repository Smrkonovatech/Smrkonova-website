"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Share2,
  Calendar,
  MapPin,
  Users,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { useContactModal } from "@/context/ContactModalContext";

const HEARINGS = [
  {
    title: "Growth plans are moving faster than digital systems.",
    body: "Many of the doctors we met were planning to open or expand a facility, and their websites, booking and follow-up were still an afterthought.",
  },
  {
    title: "Patients decide online before they walk in.",
    body: "Search, reviews and the first click on a website now shape which hospital a patient picks.",
  },
  {
    title: "Disconnected tools cost time.",
    body: "Bookings in one place, WhatsApp in another and records somewhere else means staff spend their day joining things up by hand.",
  },
];

const GALLERY_ITEMS = [
  {
    id: "booth-team",
    label: "BOOTH TEAM",
    title: "SmrkoMed & Smrkonova Booth, HOSPEX 2026",
    subtitle:
      "Our team at the SmrkoMed powered by Smrkonova booth during HOSPEX Healthcare Expo 2026 in Kochi.",
    image: "/Events/hospex-booth-team.webp",
  },
  {
    id: "dashboard-demo",
    label: "LIVE DEMO",
    title: "Live Connected Patient Journey Walkthrough",
    subtitle:
      "Demonstrating patient journeys, appointment workflows, and clinic operations directly on the booth display.",
    image: "/Events/hospex-dashboard-demo.webp",
  },
  {
    id: "floor-conversations",
    label: "CONVERSATIONS",
    title: "Listening to Healthcare Leaders on the Floor",
    subtitle:
      "Direct conversations with doctors, clinic founders, and healthcare teams on where patient enquiries get lost.",
    image: "/Events/hospex-healthcare-conversations.webp",
  },
  {
    id: "platform-walkthrough",
    label: "SYSTEMS",
    title: "Exploring Connected Hospital Systems",
    subtitle:
      "Walking visiting teams through patient booking, automated follow-ups, and unified clinic dashboards.",
    image: "/Events/hospex-platform-walkthrough.webp",
  },
];

export default function HospexRecapClient() {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const { openContactModal } = useContactModal();

  const activePhoto = GALLERY_ITEMS[activeGalleryIndex];

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <main className="relative w-full bg-[#FFFFFF] text-[#0B0C0E] font-sans selection:bg-[#000000] selection:text-[#FFFFFF] overflow-x-hidden pt-24 sm:pt-28 pb-20">
      {/* Subtle Ambient Glow */}
      <div
        className="absolute pointer-events-none -z-10 right-[2%] top-[112px] w-[350px] sm:w-[475px] h-[350px] sm:h-[444px] rounded-full blur-[106px] opacity-60"
        style={{
          background:
            "conic-gradient(from 175.13deg at 50% 50%, #126EE3 -107.31deg, #4DB4B1 126.35deg, #126EE3 252.69deg, #4DB4B1 486.35deg)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute pointer-events-none -z-10 left-0 top-[384px] w-[380px] sm:w-[550px] h-[380px] sm:h-[550px] rounded-full blur-[32px] opacity-50"
        style={{
          background:
            "radial-gradient(92.2% 92.2% at 30% 60%, rgba(0, 240, 255, 0.16) 0%, rgba(99, 102, 241, 0.05) 40%, rgba(99, 102, 241, 0) 75%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1120px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Back Link */}
        <div className="pt-6 pb-8">
          <Link
            href="/events"
            className="group inline-flex items-center gap-2 text-[#646A74] hover:text-[#0B0C0E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="font-sans font-semibold text-[12px] leading-[16px] tracking-[2.16px] uppercase">
              All Events
            </span>
          </Link>
        </div>

        {/* Hero Header */}
        <section className="pb-10 max-w-[920px]">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F3F4F6] border border-[#E5E7EB] text-[11px] font-mono uppercase tracking-[0.12em] text-[#374151] mb-5">
            Event Recap • Healthcare
          </span>

          <h1 className="font-sans font-light text-[34px] sm:text-[46px] md:text-[54px] leading-[1.1] tracking-[-1.5px] text-[#0B0C0E]">
            What Three Days at HOSPEX Taught Us About Healthcare Growth
          </h1>

          <p className="mt-6 font-sans font-normal text-lg sm:text-[20px] leading-[1.6] text-[#4B5563] max-w-[780px]">
            From 24 to 26 September 2026, our team was at the sixth edition of HOSPEX Healthcare Expo at Chakolas Pavilion, Kochi.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#FFFFFF] border border-[#E4E7EC] hover:border-[#CBD5E1] rounded-[4px] shadow-xs transition-all font-sans font-semibold text-[12px] leading-[16px] tracking-[1.6px] uppercase text-[#646A74] hover:text-[#0B0C0E] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600">Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#646A74]" />
                  <span>Share Recap</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => openContactModal()}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B0C0E] text-white hover:bg-[#222] rounded-[4px] shadow-xs transition-all font-sans font-semibold text-[12px] leading-[16px] tracking-[1.4px] uppercase cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Lead Banner Visual */}
        <section className="space-y-10 pb-12">
          <div className="relative w-full aspect-[16/10] sm:aspect-[3/2] bg-[#171717] border border-[#E5E5E5]/80 rounded-[16px] shadow-[0px_20px_45px_-12px_rgba(0,0,0,0.18)] overflow-hidden">
            <Image
              src="/Events/hospex-booth-team.webp"
              alt="Smrkonova and SmrkoMed team at HOSPEX Healthcare Expo 2026, Kochi"
              fill
              priority
              unoptimized
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 z-10 flex items-center gap-2.5 bg-black/60 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#34D399]" />
              <span className="font-sans font-medium text-[12px] leading-[16px] tracking-[0.6px] uppercase text-white">
                Event Recap • Kochi 2026
              </span>
            </div>
          </div>

          {/* Event Info Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative bg-[#FFFFFF] border border-[#E4E7EC]/80 rounded-[8px] p-6 shadow-xs overflow-hidden flex flex-col justify-between">
              <div className="flex items-center justify-between pb-3">
                <span className="font-sans font-semibold text-[11px] leading-[16px] tracking-[1.98px] uppercase text-[#646A74]">
                  Dates
                </span>
                <Calendar className="w-3.5 h-3.5 text-[#0B0C0E]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-sans font-normal text-[18px] leading-[28px] text-[#0B0C0E]">
                  24–26 September 2026
                </h2>
                <p className="font-sans font-normal text-[12px] leading-[16px] text-[#646A74]">
                  Sixth Edition • 3-Day Healthcare Expo
                </p>
              </div>
            </div>

            <div className="relative bg-[#FFFFFF] border border-[#E4E7EC]/80 rounded-[8px] p-6 shadow-xs overflow-hidden flex flex-col justify-between">
              <div className="flex items-center justify-between pb-3">
                <span className="font-sans font-semibold text-[11px] leading-[16px] tracking-[1.98px] uppercase text-[#646A74]">
                  Venue
                </span>
                <MapPin className="w-3.5 h-3.5 text-[#0B0C0E]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-sans font-normal text-[18px] leading-[28px] text-[#0B0C0E]">
                  Chakolas Pavilion
                </h2>
                <p className="font-sans font-normal text-[12px] leading-[16px] text-[#646A74]">
                  Kalamassery, Kochi, Kerala
                </p>
              </div>
            </div>

            <div className="relative bg-[#FFFFFF] border border-[#E4E7EC]/80 rounded-[8px] p-6 shadow-xs overflow-hidden flex flex-col justify-between">
              <div className="flex items-center justify-between pb-3">
                <span className="font-sans font-semibold text-[11px] leading-[16px] tracking-[1.98px] uppercase text-[#646A74]">
                  Who We Met
                </span>
                <Users className="w-3.5 h-3.5 text-[#0B0C0E]" />
              </div>
              <div className="space-y-1">
                <h2 className="font-sans font-normal text-[18px] leading-[28px] text-[#0B0C0E]">
                  Healthcare Builders
                </h2>
                <p className="font-sans font-normal text-[12px] leading-[16px] text-[#646A74]">
                  Hospital Owners, Doctors &amp; Bio-Teams
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Recap Narrative */}
          <div className="max-w-[820px] mx-auto space-y-10 pt-4 text-[#374151] text-[16px] sm:text-[17.5px] leading-[1.75]">
            <p className="text-[#111827] text-[18px] sm:text-[20px] leading-[1.65] font-normal">
              HOSPEX brings together the people who build and run healthcare in Kerala: doctors opening their first clinic, hospitals planning to expand, biomedical engineers and purchase managers. We went to listen.
            </p>

            {/* Why we were there */}
            <section className="space-y-4">
              <h2 className="font-sans font-medium text-[22px] sm:text-[26px] leading-[1.25] tracking-[-0.4px] text-[#0B0C0E]">
                Why we were there
              </h2>
              <p>
                Most of our healthcare work starts with one question: where does a hospital lose patients?
              </p>
              <p>
                Usually it isn&apos;t the treatment. It&apos;s what happens before the visit and after it: a hard-to-find website, an unanswered enquiry, a missed follow-up. HOSPEX gave us three days of direct conversations with the people facing those problems every day.
              </p>
            </section>

            {/* What we heard */}
            <section className="space-y-5">
              <h2 className="font-sans font-medium text-[22px] sm:text-[26px] leading-[1.25] tracking-[-0.4px] text-[#0B0C0E]">
                What we heard
              </h2>
              <ul className="space-y-4 list-none pl-0">
                {HEARINGS.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB]/70 p-5"
                  >
                    <p className="m-0 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#374151]">
                      <strong className="font-semibold text-[#111827]">{item.title}</strong>{" "}
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {/* What we're taking forward */}
            <section className="space-y-4">
              <h2 className="font-sans font-medium text-[22px] sm:text-[26px] leading-[1.25] tracking-[-0.4px] text-[#0B0C0E]">
                What we&apos;re taking forward
              </h2>
              <p>
                Healthcare never sleeps, and the systems behind it shouldn&apos;t either. We came back with clearer ideas on how hospitals and clinics in Kerala find, book and keep patients, and we&apos;re putting them into the healthcare systems we build, from patient booking platforms to hospital dashboards.
              </p>
            </section>

            {/* CTA Box */}
            <div className="bg-[#F8FAFC] border-l-4 border-[#0B0C0E] rounded-r-[12px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h3 className="font-sans font-semibold text-[18px] text-[#0B0C0E]">
                  Planning to grow your hospital or clinic?
                </h3>
                <p className="text-[15px] text-[#4B5563] mt-1">
                  If we didn&apos;t meet you in Kochi, let&apos;s talk now.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openContactModal()}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B0C0E] text-white hover:bg-[#222] rounded-[4px] font-sans font-semibold text-[12px] tracking-[1px] uppercase whitespace-nowrap cursor-pointer transition-colors self-start sm:self-auto"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Section - Event Showcase Gallery */}
        <section
          aria-label="Event Gallery"
          className="relative bg-[#F8F9FA] border-y border-[#E4E7EC]/80 -mx-6 sm:-mx-10 lg:-mx-12 px-6 sm:px-10 lg:px-12 py-14 md:py-16 overflow-hidden"
        >
          <div className="max-w-[1120px] mx-auto space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <span className="font-sans font-bold text-[12px] leading-[16px] tracking-[2.88px] uppercase text-[#404040]">
                  Gallery
                </span>
                <h2 className="mt-2 font-sans font-light text-[28px] sm:text-[36px] md:text-[42px] leading-[1.08] text-[#0B0C0E]">
                  MOMENTS FROM HOSPEX 2026
                </h2>
              </div>
              <p className="max-w-[420px] font-sans font-normal text-[14px] leading-[20px] text-[#646A74]">
                Snapshots from the SmrkoMed &amp; Smrkonova booth, live platform demos, and conversations with healthcare teams in Kochi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Master Preview */}
              <div className="lg:col-span-8 relative aspect-[3/2] bg-[#171717] border border-[#E4E7EC] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col justify-end">
                <Image
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  fill
                  unoptimized
                  className="object-cover object-center transition-all duration-500"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative z-10 p-5 sm:p-7 space-y-1.5">
                  <h3 className="font-sans font-semibold text-[18px] sm:text-[22px] leading-[1.3] text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="font-sans font-normal text-[13.5px] sm:text-[14px] leading-[20px] text-[#E5E7EB] max-w-[560px]">
                    {activePhoto.subtitle}
                  </p>
                </div>
              </div>

              {/* 2x2 Thumbnail Grid */}
              <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                {GALLERY_ITEMS.map((item, idx) => {
                  const isSelected = activeGalleryIndex === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveGalleryIndex(idx)}
                      className={`group relative aspect-[3/2] rounded-[12px] overflow-hidden transition-all text-left cursor-pointer ${
                        isSelected
                          ? "ring-2 ring-[#0B0C0E] shadow-md"
                          : "ring-1 ring-[#E4E7EC] opacity-80 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.label}
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors" />
                      <span className="absolute bottom-2 left-2.5 z-10 font-sans font-bold text-[10px] leading-[15px] tracking-[0.5px] uppercase text-white">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Topics Footer */}
        <div className="pt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-sans font-semibold text-[12px] leading-[16px] tracking-[2.16px] uppercase text-[#646A74] mr-2">
              Focus Areas
            </span>
            <span className="px-3 py-1 bg-[#F8F9FA] border border-[#E4E7EC] rounded-[4px] font-sans font-medium text-[12px] leading-[16px] text-[#0B0C0E]">
              PATIENT JOURNEYS
            </span>
            <span className="px-3 py-1 bg-[#F8F9FA] border border-[#E4E7EC] rounded-[4px] font-sans font-medium text-[12px] leading-[16px] text-[#0B0C0E]">
              BOOKING PLATFORMS
            </span>
            <span className="px-3 py-1 bg-[#F8F9FA] border border-[#E4E7EC] rounded-[4px] font-sans font-medium text-[12px] leading-[16px] text-[#0B0C0E]">
              HOSPITAL DASHBOARDS
            </span>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 font-sans font-bold text-[12px] leading-[16px] tracking-[1.6px] uppercase text-[#0B0C0E] hover:text-[#646A74] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Events</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
