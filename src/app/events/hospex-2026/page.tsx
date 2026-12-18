import React from "react";
import type { Metadata } from "next";
import HospexRecapClient from "@/components/events/HospexRecapClient";

export const metadata: Metadata = {
  title: "Smrkonova at HOSPEX Healthcare Expo 2026, Kochi",
  description:
    "Our recap from HOSPEX 2026 in Kochi: what we heard from hospital owners and doctors about patient journeys, digital systems and growing a healthcare practice.",
};

export default function HospexEventDetailPage() {
  return <HospexRecapClient />;
}
