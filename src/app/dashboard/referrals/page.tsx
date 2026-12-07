"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Check,
  Copy,
  Gift,
  MessageCircle,
  Share2,
  TicketPercent,
  Users,
} from "lucide-react";

import { Alert, EmptyState } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { useRequireAuth } from "@/lib/auth";
import { formatDateTime, naira } from "@/lib/utils";
import type { CouponItem, ReferralActivityItem } from "@/lib/types";

export default function DashboardReferralsPage() {
  const { user, loading: authLoading } = useRequireAuth();
  const { toast } = useToast();
  const [copiedField, setCopiedField] = React.useState<"code" | "link" | null>(null);

  const overview = useQuery({
    queryKey: ["my-referral-overview"],
    queryFn: api.myReferralOverview,
    enabled: Boolean(user),
  });

  const history = useQuery({
    queryKey: ["my-referral-history"],
    queryFn: api.myReferralHistory,
    enabled: Boolean(user),
  });

  const coupons = useQuery({
    queryKey: ["my-coupons"],
    queryFn: () => api.myCoupons(),
    enabled: Boolean(user),
  });

  async function copyText(text: string, field: "code" | "link") {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      toast(field === "code" ? "Referral code copied." : "Referral link copied.", "success");
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast("Could not copy to clipboard.", "error");
    }
  }

  if (authLoading || !user) {
    return (
      <div className="container py-10">
        <div className="mx-auto max-w-4xl space-y-5">
          <Skeleton className="h-9 w-56" />
          <Skeleton className="h-48 w-full rounded-3xl" />
          <div className="grid gap-4 sm:grid-cols-3">
            <Skeleton className="h-24 rounded-2xl" />
            <Skeleton className="h-24 rounded-2xl" />
            <Skeleton className="h-24 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  const data = overview.data;
  const whatsappShareUrl = data
    ? `https://wa.me/?text=${encodeURIComponent(
        `Ride clean and on time with e-Shuttle between Umuahia, Aba and Sam Mbakwe Airport. Sign up with my referral link: ${data.referral_link}`,
      )}`
    : "#";

  return (
    <div className="container py-8 lg:py-12">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-forest dark:text-cream-100/75 dark:hover:text-cream-50"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to dashboard
        </Link>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-display-sm font-extrabold text-forest dark:text-cream-50">
              Referrals &amp; Rewards
            </h1>
            <p className="mt-1 text-sm text-ink-muted dark:text-cream-100/70">
              Invite friends to e-Shuttle and unlock discount coupons when they complete their first ride.
            </p>
          </div>
          <Button asChild>
            <Link href="/search">Book a Ride</Link>
          </Button>
        </div>

        {data && !data.program_active && (
          <Alert variant="warning" title="Referral program paused" className="mt-6">
            <p>
              New referral signups are currently paused, but any available coupons in your wallet can still be redeemed before expiry.
            </p>
          </Alert>
        )}

        {/* Share card */}
        <Card className="mt-6 border border-forest/15 bg-hero-tint p-6 sm:p-8 text-white shadow-card">
          {overview.isLoading || !data ? (
            <div className="space-y-4">
              <Skeleton className="h-6 w-48 bg-white/15" />
              <Skeleton className="h-12 w-full bg-white/15" />
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-leaf-light">
                  <Gift className="size-3.5" aria-hidden />
                  Earn {data.current_reward_percentage}% Off Next Ride
                </div>
                <h2 className="mt-3 text-xl font-extrabold text-white">
                  Share your personal referral link
                </h2>
                <p className="mt-1.5 text-sm text-white/75">
                  When a new passenger signs up using your link or code and completes their first
                  eligible e-Shuttle ride, your {data.current_reward_percentage}% coupon is issued automatically
                  (valid for {data.coupon_validity_days} days).
                </p>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5">
                  <p className="type-caption font-bold uppercase tracking-wider text-white/65">
                    Your Referral Code
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-xl font-extrabold tracking-wider text-white">
                      {data.referral_code}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      className="bg-white/15 text-white hover:bg-white/25"
                      onClick={() => copyText(data.referral_code, "code")}
                    >
                      {copiedField === "code" ? <Check className="size-4" /> : <Copy className="size-4" />}
                      {copiedField === "code" ? "Copied" : "Copy"}
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    className="flex-1 bg-leaf text-forest hover:bg-leaf-light font-bold"
                    onClick={() => copyText(data.referral_link, "link")}
                  >
                    {copiedField === "link" ? <Check className="size-4" /> : <Share2 className="size-4" />}
                    {copiedField === "link" ? "Link copied" : "Copy Invite Link"}
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    className="bg-white/15 text-white hover:bg-white/25"
                  >
                    <a href={whatsappShareUrl} target="_blank" rel="noreferrer">
                      <MessageCircle className="size-4" aria-hidden />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Live stats */}
        {data && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <StatTile label="Total Invited" value={String(data.total_referrals)} />
            <StatTile label="Pending Ride" value={String(data.pending_referrals)} />
            <StatTile label="Completed" value={String(data.successful_referrals)} />
            <StatTile label="Coupons Earned" value={String(data.coupons_earned)} />
            <StatTile label="Available Now" value={String(data.available_coupons)} highlight />
            <StatTile label="Total Saved" value={naira(data.total_discount_saved_kobo)} />
          </div>
        )}

        {/* Coupon wallet */}
        <section className="mt-8">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-forest dark:text-cream-50">
              <TicketPercent className="size-5 text-moss dark:text-leaf" aria-hidden />
              Your Discount Coupons
            </h2>
            <span className="text-xs text-ink-soft dark:text-cream-100/70">
              Apply directly at checkout
            </span>
          </div>

          {coupons.isLoading ? (
            <Skeleton className="h-32 w-full rounded-2xl" />
          ) : !coupons.data?.length ? (
            <EmptyState
              icon={TicketPercent}
              title="No coupons earned yet"
              description="Once an invited friend completes their first ride, your discount coupon will appear here automatically."
            />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {coupons.data.map((coupon) => (
                <CouponCard key={coupon.id} coupon={coupon} />
              ))}
            </div>
          )}
        </section>

        {/* Referral activity list */}
        <section className="mt-8">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold text-forest dark:text-cream-50">
            <Users className="size-5 text-moss dark:text-leaf" aria-hidden />
            Referral Activity
          </h2>

          {history.isLoading ? (
            <Skeleton className="h-32 w-full rounded-2xl" />
          ) : !history.data?.length ? (
            <EmptyState
              icon={Users}
              title="No referrals yet"
              description="Share your referral link above to invite your first passenger."
            />
          ) : (
            <Card className="divide-y divide-cream-200 dark:divide-white/10">
              {history.data.map((item) => (
                <ReferralRow key={item.id} item={item} />
              ))}
            </Card>
          )}
        </section>
      </div>
    </div>
  );
}

function StatTile({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <Card className={`p-4 ${highlight ? "border-moss/40 bg-[#EAF5EC]/60 dark:bg-leaf/10" : ""}`}>
      <p className="type-caption font-bold uppercase tracking-wider text-ink-soft dark:text-cream-100/70">
        {label}
      </p>
      <p className="tabular mt-1.5 text-2xl font-extrabold text-forest dark:text-cream-50">
        {value}
      </p>
    </Card>
  );
}

function CouponCard({ coupon }: { coupon: CouponItem }) {
  const isAvailable = coupon.status === "available";
  const badgeVariant =
    coupon.status === "available"
      ? "leaf"
      : coupon.status === "redeemed"
        ? "teal"
        : coupon.status === "reserved"
          ? "amber"
          : "clay";

  return (
    <Card className="flex flex-col justify-between gap-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-base font-extrabold tracking-wide text-forest dark:text-cream-50">
            {coupon.code}
          </p>
          <p className="mt-0.5 text-sm font-bold text-moss dark:text-leaf-light">
            {Number(coupon.discount_percentage)}% off eligible booking
          </p>
        </div>
        <Badge variant={badgeVariant}>{coupon.status}</Badge>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-cream-200 pt-3 text-xs text-ink-soft dark:border-white/10 dark:text-cream-100/70">
        <span>
          {coupon.expires_at ? `Expires ${formatDateTime(coupon.expires_at)}` : "No expiry"}
        </span>
        {isAvailable && (
          <Link href="/search" className="font-bold text-moss dark:text-leaf hover:underline">
            Use on next trip &rarr;
          </Link>
        )}
      </div>
    </Card>
  );
}

function ReferralRow({ item }: { item: ReferralActivityItem }) {
  const variant =
    item.status === "rewarded"
      ? "leaf"
      : item.status === "pending"
        ? "amber"
        : "clay";

  const statusLabel =
    item.status === "rewarded"
      ? "Rewarded"
      : item.status === "pending"
        ? "Awaiting first ride"
        : item.status;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-4">
      <div>
        <p className="font-semibold text-ink dark:text-cream-50">{item.referred_user_display}</p>
        <p className="text-xs text-ink-soft dark:text-cream-100/70">
          Joined {formatDateTime(item.attributed_at)}
          {item.reward_coupon_code ? ` · Unlocked coupon ${item.reward_coupon_code}` : ""}
        </p>
      </div>
      <Badge variant={variant}>{statusLabel}</Badge>
    </div>
  );
}
