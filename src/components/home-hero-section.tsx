"use client";

import Link from "next/link";
import { ArrowRight, Clock, QrCode, Zap } from "lucide-react";

import { TypewriterText } from "@/components/typewriter-text";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HomeHeroSection({ fareLabel: _fareLabel }: { fareLabel?: string }) {
  return (
    <section
      className="relative flex min-h-[calc(100svh-60px)] min-h-[calc(100dvh-60px)] snap-start flex-col justify-center overflow-hidden bg-hero-tint pb-16 pt-6 sm:min-h-[500px] sm:py-10 lg:min-h-[540px] lg:py-12"
      aria-label="Ride Smart. Arrive On Time. — e-Shuttle airport shuttle"
    >
      {/* ── Main Full-Bleed Background Image with Left-Side Partial Blur ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-shuttle-card.png"
          alt="Ecojindu electric shuttle on airport runway"
          className="h-full w-full object-cover object-[78%_center] sm:object-[72%_center] lg:object-[80%_center]"
          loading="eager"
        />

        {/* Left-side directional blur overlay (feathered smoothly toward the right) */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-full sm:w-[75%] lg:w-[62%] backdrop-blur-md sm:backdrop-blur-lg"
          style={{
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 55%, rgba(0,0,0,0) 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 55%, rgba(0,0,0,0) 100%)",
          }}
        />

        {/* Directional contrast gradient: deep tint on left for text legibility, transparent on right so the car shines */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-hero-tint/95 via-hero-tint/85 to-hero-tint/25 lg:via-hero-tint/70 lg:to-transparent" />

        {/* Top/bottom edge blending */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-hero-tint/50 via-transparent to-hero-tint/90" />
      </div>

      {/* ── Hero Main Content ── */}
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Left Side: Typography, CTAs & Value Props (over the blurred section) */}
        <div className="max-w-xl text-center sm:text-left">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white shadow-soft backdrop-blur-md">
            <Zap className="size-3.5 text-leaf" aria-hidden />
            <span>100% Electric Airport Transfers</span>
          </div>

          {/* Headline with Typewriter */}
          <h1 className="mt-3.5 text-balance text-3xl font-extrabold tracking-tight text-white sm:mt-4 sm:text-4xl md:text-5xl lg:text-6xl drop-shadow-sm">
            Ride Smart. <br className="hidden sm:inline" />
            <TypewriterText text="Arrive On Time." />
          </h1>

          {/* Description */}
          <p className="mt-3 max-w-lg text-pretty text-sm leading-relaxed text-white/90 drop-shadow-sm sm:mt-3.5 sm:text-base md:text-lg">
            Zero-emission electric shuttles.
            Upload your flight ticket or select your run—instant QR boarding pass ready to board.
          </p>

          {/* Primary CTAs */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:justify-start">
            <Link
              href="/book"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-white px-7 font-bold text-hero-tint shadow-soft hover:bg-white/90 active:scale-[0.98]",
              )}
            >
              Book a Seat
            </Link>
            <Link
              href="/subscriptions"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "rounded-full border-white/35 bg-white/10 px-6 font-semibold text-white backdrop-blur-sm hover:bg-white/20 hover:text-white active:scale-[0.98]",
              )}
            >
              View Tiers
              <ArrowRight className="size-4 ml-1.5" aria-hidden />
            </Link>
          </div>

          {/* Trust points */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-medium text-white/90 sm:mt-7 sm:justify-start sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-[#8FE029]" aria-hidden />
              <span>4 departures daily</span>
            </span>
            <span className="hidden h-3.5 w-px bg-white/30 sm:inline-block" aria-hidden />
            <span className="inline-flex items-center gap-1.5">
              <QrCode className="size-4 text-[#8FE029]" aria-hidden />
              <span>tickets in 3-simple steps</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
