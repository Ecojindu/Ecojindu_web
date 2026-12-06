"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Gift, Share2, TicketPercent } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export function HomeReferralSection() {
  const { user, loading } = useAuth();

  const ctaHref = user ? "/dashboard/referrals" : "/auth/login?next=/dashboard/referrals";
  const ctaLabel = !loading && user ? "Refer Friends Now" : "Login to Start Referring";

  return (
    <section
      id="referrals"
      aria-labelledby="referrals-heading"
      className="section-shell bg-cream dark:bg-[#0D1A10]"
    >
      <div className="container">
        <div className="rounded-[2rem] border border-forest/15 bg-hero-tint text-white shadow-card dark:border-white/10">
          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14">
            {/* Left column: Editorial message, how-it-works summary & CTA */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-leaf-light">
                <Gift className="size-3.5" aria-hidden />
                Referrals &amp; Rewards
              </div>

              <h2
                id="referrals-heading"
                className="mt-4 text-display-sm font-extrabold tracking-tight text-white sm:text-display-md"
              >
                Invite friends to e-Shuttle. Earn a discount on your next ride.
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
                Share your unique referral link or code with new passengers. Once an invited
                friend creates an account and completes their first eligible ride, you automatically
                receive a percentage discount coupon for a future e-Shuttle booking.
              </p>

              <div className="mt-7 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-leaf-light">
                    1 · Share Link
                  </p>
                  <p className="mt-1 text-sm text-white/85">
                    Copy your personal referral code from your dashboard.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-leaf-light">
                    2 · Friend Rides
                  </p>
                  <p className="mt-1 text-sm text-white/85">
                    They register with your code and complete their first trip.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-leaf-light">
                    3 · Save at Checkout
                  </p>
                  <p className="mt-1 text-sm text-white/85">
                    Your reward coupon unlocks automatically for your next trip.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-leaf text-forest hover:bg-leaf-light font-bold"
                >
                  <Link href={ctaHref}>
                    {ctaLabel}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </Button>

                {!loading && !user && (
                  <Link
                    href="/auth/register?next=/dashboard/referrals"
                    className="text-sm font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline"
                  >
                    New passenger? Create an account
                  </Link>
                )}
              </div>
            </div>

            {/* Right column: Clean unified visual flow within the same container */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8 backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-leaf-light">
                  How your reward unlocks
                </p>

                <ol className="mt-6 space-y-5">
                  <li className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-leaf/20 text-leaf-light">
                      <Share2 className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-bold text-white">Unique Referral Link &amp; Code</p>
                      <p className="mt-0.5 text-sm text-white/75">
                        One-tap WhatsApp sharing and direct signup tracking for every invited rider.
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-leaf/20 text-leaf-light">
                      <CheckCircle2 className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-bold text-white">Verified First Completed Ride</p>
                      <p className="mt-0.5 text-sm text-white/75">
                        Rewards trigger fairly only after your friend completes an eligible ride.
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-leaf text-forest">
                      <TicketPercent className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-bold text-white">Instant Discount Coupon</p>
                      <p className="mt-0.5 text-sm text-white/75">
                        View your earned coupons in your dashboard and apply them right before you pay.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
