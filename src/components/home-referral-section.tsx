"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Gift } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

export function HomeReferralSection() {
  const { user, loading } = useAuth();

  const ctaHref = user ? "/dashboard/referrals" : "/auth/login?next=/dashboard/referrals";
  const ctaLabel = !loading && user ? "Refer Friends Now" : "Login to Start Referring";

  return (
    <section
      id="referrals"
      aria-labelledby="referrals-heading"
      className="bg-white pb-12 sm:pb-16 lg:pb-20 dark:bg-[var(--page-bg)]"
    >
      <div className="container">
        <div className="rounded-[2rem] border border-forest/15 bg-hero-tint text-white shadow-card dark:border-white/10">
          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14">
            {/* Left column: Editorial message, highlights & CTA */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-leaf-light">
                <Gift className="size-3.5" aria-hidden />
                Referrals &amp; Rewards
              </div>

              <h2
                id="referrals-heading"
                className="mt-4 type-h1 text-leaf"
              >
                Your next ride could be on us.
              </h2>

              <p className="mt-2 max-w-xl text-lg font-bold tracking-tight text-white sm:text-xl">
                Invite a friend today and earn a discount on your next ride.
              </p>

              <p className="mt-4 max-w-xl type-body text-white/85">
                Bring your friends on board with E-Shuttle. When someone you invite completes their
                first eligible ride, you earn a discount on your next ride. It&apos;s our way of
                rewarding you for helping more people travel smarter.
              </p>

              <ul className="mt-6 space-y-3 type-body font-medium text-white/95">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 shrink-0 text-leaf" aria-hidden />
                  <span>Earn a reward for every successful referral</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 shrink-0 text-leaf" aria-hidden />
                  <span>Use your rewards on future eligible rides</span>
                </li>
              </ul>

              <div className="mt-8 hidden flex-wrap items-center gap-4 lg:flex">
                <Link
                  href={ctaHref}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-leaf font-bold text-forest hover:bg-leaf-light",
                  )}
                >
                  {ctaLabel}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>

            {/* Right column: Clean unified visual flow within the same container */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8 backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-leaf-light">
                  How your reward unlocks
                </p>

                <ol className="mt-6 space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-leaf/20 text-sm font-extrabold text-leaf-light">
                      01
                    </span>
                    <div>
                      <p className="font-bold text-white">Share your referral link</p>
                      <p className="mt-0.5 text-sm text-white/75">
                        Invite friends and family using your personal referral link.
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-leaf/20 text-sm font-extrabold text-leaf-light">
                      02
                    </span>
                    <div>
                      <p className="font-bold text-white">Your friend takes a ride</p>
                      <p className="mt-0.5 text-sm text-white/75">
                        They sign up through your link and complete their first eligible ride.
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-leaf/20 text-sm font-extrabold text-leaf-light">
                      03
                    </span>
                    <div>
                      <p className="font-bold text-white">Enjoy your ride discount</p>
                      <p className="mt-0.5 text-sm text-white/75">
                        Your reward coupon arrives in your dashboard, ready for your next eligible
                        booking.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="mt-7 flex lg:hidden">
                <Link
                  href={ctaHref}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "w-full bg-leaf font-bold text-forest hover:bg-leaf-light sm:w-auto",
                  )}
                >
                  {ctaLabel}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
