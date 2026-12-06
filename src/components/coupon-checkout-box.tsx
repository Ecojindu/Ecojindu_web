"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Tag, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { naira } from "@/lib/utils";
import type { CouponValidateResponse } from "@/lib/types";

export function CouponCheckoutBox({
  tripId,
  seats,
  originalFareKobo,
  disabled = false,
  appliedCoupon,
  onApply,
}: {
  tripId: string;
  seats: number;
  originalFareKobo: number;
  disabled?: boolean;
  appliedCoupon: CouponValidateResponse | null;
  onApply: (result: CouponValidateResponse | null) => void;
}) {
  const { user, loading: authLoading } = useAuth();
  const pathname = usePathname();
  const [codeInput, setCodeInput] = React.useState(appliedCoupon?.coupon?.code ?? "");
  const [validating, setValidating] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const availableCoupons = useQuery({
    queryKey: ["my-available-coupons", user?.id],
    queryFn: () => api.myCoupons("available"),
    enabled: Boolean(user) && !disabled,
    staleTime: 30_000,
  });

  // Re-validate automatically if seat count changes while a coupon is applied.
  React.useEffect(() => {
    const appliedCode = appliedCoupon?.coupon?.code;
    if (!appliedCode || disabled || !user) return;
    let active = true;
    api
      .validateCoupon({ code: appliedCode, trip_id: tripId, seats })
      .then((res) => {
        if (!active) return;
        if (res.valid) {
          onApply(res);
          setErrorMessage(null);
        } else {
          onApply(null);
          setErrorMessage(res.message);
        }
      })
      .catch(() => {
        if (active) onApply(null);
      });
    return () => {
      active = false;
    };
    // Intentionally re-run when seats or tripId changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seats, tripId, disabled]);

  if (disabled) return null;

  async function applyCode(rawCode: string) {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMessage("Enter a coupon code.");
      return;
    }
    setValidating(true);
    setErrorMessage(null);
    try {
      const res = await api.validateCoupon({ code: cleaned, trip_id: tripId, seats });
      if (!res.valid) {
        onApply(null);
        setErrorMessage(res.message);
      } else {
        setCodeInput(res.coupon?.code ?? cleaned);
        onApply(res);
      }
    } catch (err) {
      onApply(null);
      setErrorMessage(err instanceof ApiError ? err.message : "Could not validate that coupon.");
    } finally {
      setValidating(false);
    }
  }

  function clearCoupon() {
    setCodeInput("");
    setErrorMessage(null);
    onApply(null);
  }

  if (authLoading) return null;

  if (!user) {
    return (
      <div className="mt-4 rounded-2xl border border-dashed border-ink/15 dark:border-white/15 p-3.5 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-medium text-ink-muted dark:text-cream-100/75">
            <Tag className="size-4 text-moss dark:text-leaf-light" aria-hidden />
            Have a referral discount coupon?
          </span>
          <Link
            href={`/auth/login?next=${encodeURIComponent(pathname)}`}
            className="text-xs font-bold text-moss dark:text-leaf-light hover:underline"
          >
            Sign in to apply
          </Link>
        </div>
      </div>
    );
  }

  const wallet = availableCoupons.data ?? [];

  return (
    <div className="mt-4 rounded-2xl border border-ink/10 bg-cream-100/70 p-4 dark:border-white/10 dark:bg-white/[0.04]">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest dark:text-cream-100">
          <Tag className="size-3.5 text-moss dark:text-leaf-light" aria-hidden />
          Discount coupon
        </p>
        {appliedCoupon?.valid && (
          <button
            type="button"
            onClick={clearCoupon}
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted hover:text-danger dark:text-cream-100/70"
          >
            <X className="size-3.5" aria-hidden />
            Remove
          </button>
        )}
      </div>

      {wallet.length > 0 && !appliedCoupon?.valid && (
        <div className="mt-2.5 flex flex-wrap gap-2">
          {wallet.map((c) => (
            <button
              key={c.id}
              type="button"
              disabled={validating}
              onClick={() => applyCode(c.code)}
              className="rounded-full border border-moss/30 bg-white px-3 py-1 text-xs font-bold text-forest transition-colors hover:bg-moss/10 dark:border-leaf/30 dark:bg-forest-light/40 dark:text-cream-50"
            >
              Use {c.code} ({Number(c.discount_percentage)}% off)
            </button>
          ))}
        </div>
      )}

      {appliedCoupon?.valid && appliedCoupon.coupon ? (
        <div className="mt-3 flex items-start justify-between gap-3 rounded-xl bg-moss/10 p-3 dark:bg-leaf/15">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-moss dark:text-leaf-light" aria-hidden />
            <div>
              <p className="text-sm font-bold text-forest dark:text-cream-50">
                {appliedCoupon.coupon.code} · {Number(appliedCoupon.coupon.discount_percentage)}% discount applied
              </p>
              <p className="text-xs text-ink-muted dark:text-cream-100/75">
                Original {naira(originalFareKobo)} · You save{" "}
                <strong className="text-moss dark:text-leaf-light">
                  {naira(appliedCoupon.discount_kobo)}
                </strong>
              </p>
            </div>
          </div>
          <p className="tabular text-sm font-extrabold text-forest dark:text-cream-50">
            {naira(appliedCoupon.final_amount_kobo)}
          </p>
        </div>
      ) : (
        <div className="mt-2.5 flex gap-2">
          <Input
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
            placeholder="Enter coupon code (e.g. ESR-XXXXXXX)"
            className="h-10 text-sm uppercase"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => applyCode(codeInput)}
            loading={validating}
            className="h-10 shrink-0 px-4"
          >
            Apply
          </Button>
        </div>
      )}

      {errorMessage && (
        <p className="mt-2 text-xs font-medium text-danger" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
