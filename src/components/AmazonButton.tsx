"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  compact?: boolean;
  className?: string;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label,
  compact = false,
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qrpp-region-change", onChange);
    return () => window.removeEventListener("qrpp-region-change", onChange);
  }, []);

  const href = buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);
  const storeName = region === "ES" ? "Amazon España" : "Amazon USA/Latam";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#221814] font-extrabold text-[#faf4ee] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#3d2922] ${
        compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-xs sm:text-sm"
      } ${className}`}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#eeb892] text-[10px] font-black text-[#221814]">
        →
      </span>
      <span>{label || `Ver precio en ${storeName}`}</span>
    </a>
  );
}
