"use client";

import * as React from "react";
import { Suspense } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Calendar, CheckCircle2, CreditCard, MapPin, Search, Users } from "lucide-react";

import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { ApiError, api } from "@/lib/api";
import { openCheckout, preloadPaystack } from "@/lib/paystack";
import { formatDateLong, naira } from "@/lib/utils";
import type { CharterResponse } from "@/lib/types";

export default function CharterDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="container max-w-lg py-12">
          <Skeleton className="h-64 w-full rounded-3xl" />
        </div>
      }
    >
      <CharterDetailView />
    </Suspense>
  );
}

function CharterDetailView() {
  const { reference } = useParams<{ reference: string }>();
  const params = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();

  const token = params.get("token") ?? "";
  const justPaid = params.get("paid") === "1";

  const [phone, setPhone] = React.useState("");
  const [manualResult, setManualResult] = React.useState<CharterResponse | null>(null);
  const [paying, setPaying] = React.useState(false);

  React.useEffect(() => {
    preloadPaystack();
  }, []);

  const tokenized = useQuery({
    queryKey: ["public-charter", reference, token],
    queryFn: () => api.publicCharter(reference, token),
    enabled: Boolean(token && reference),
    retry: false,
  });

  const phoneLookup = useMutation({
    mutationFn: () => api.lookupCharter(reference, phone),
    onSuccess: (res) => setManualResult(res),
    onError: (err) => {
      toast(
        err instanceof ApiError ? err.message : "Could not find a charter with that phone number.",
        "error",
      );
    },
  });

  const data = manualResult ?? tokenized.data ?? null;

  async function handlePay() {
    if (!data?.payment) return;
    setPaying(true);
    await openCheckout(data.payment, {
      onSuccess: (payRef) => {
        router.push(`/booking/callback?reference=${payRef}`);
      },
      onCancel: () => setPaying(false),
      onError: (msg) => {
        setPaying(false);
        toast(msg, "error");
      },
    });
  }

  if (token && tokenized.isLoading) {
    return (
      <div className="container max-w-lg py-12">
        <Skeleton className="h-72 w-full rounded-3xl" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container max-w-md py-12">
        <Card className="p-6 sm:p-8">
          <h1 className="text-xl font-extrabold text-forest dark:text-cream-50">
            Charter {reference}
          </h1>
          <p className="mt-2 text-sm text-ink-muted dark:text-cream-100/75">
            {tokenized.error instanceof ApiError
              ? tokenized.error.message
              : "Confirm the phone number on this charter request to view your quote or pay."}
          </p>

          <form
            className="mt-5 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              phoneLookup.mutate();
            }}
          >
            <Field label="Phone number" htmlFor="charter_phone">
              <Input
                id="charter_phone"
                type="tel"
                placeholder="0815 447 1570"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </Field>
            <Button type="submit" block size="lg" loading={phoneLookup.isPending}>
              <Search className="size-4" aria-hidden />
              View Charter Quote
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  const c = data.charter;

  return (
    <div className="container max-w-lg py-10 lg:py-14">
      {(justPaid || c.status === "confirmed" || c.status === "assigned" || c.status === "completed") && (
        <Alert variant="success" title="Charter Confirmed" className="mb-6">
          <p>
            Payment received for {c.reference}. Our operations desk will coordinate your electric vehicle and driver before departure.
          </p>
        </Alert>
      )}

      <Card className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-soft dark:text-cream-100/70">
              Charter Reference
            </p>
            <h1 className="font-mono text-2xl font-extrabold text-forest dark:text-cream-50">
              {c.reference}
            </h1>
          </div>
          <Badge variant={c.status === "confirmed" ? "leaf" : c.status === "quoted" ? "amber" : "neutral"}>
            {c.status}
          </Badge>
        </div>

        <p className="mt-3 text-sm text-ink-muted dark:text-cream-100/75">{data.message}</p>

        <dl className="mt-6 space-y-3 border-t border-cream-200 pt-5 text-sm dark:border-white/10">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-moss dark:text-leaf" aria-hidden />
            <div>
              <dt className="text-xs text-ink-soft dark:text-cream-100/65">Itinerary</dt>
              <dd className="font-semibold text-ink dark:text-cream-50">
                {c.origin_text} &rarr; {c.destination_text}
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="mt-0.5 size-4 shrink-0 text-moss dark:text-leaf" aria-hidden />
            <div>
              <dt className="text-xs text-ink-soft dark:text-cream-100/65">Service Date</dt>
              <dd className="font-semibold text-ink dark:text-cream-50">
                {formatDateLong(c.service_date)}
                {c.preferred_time ? ` · ${c.preferred_time}` : ""}
                {c.return_trip ? " (Return trip)" : ""}
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Users className="mt-0.5 size-4 shrink-0 text-moss dark:text-leaf" aria-hidden />
            <div>
              <dt className="text-xs text-ink-soft dark:text-cream-100/65">Passengers</dt>
              <dd className="font-semibold text-ink dark:text-cream-50">
                {c.passengers} passenger{c.passengers === 1 ? "" : "s"}
              </dd>
            </div>
          </div>
        </dl>

        {c.quoted_amount_kobo && (
          <div className="mt-6 rounded-2xl bg-cream-100 p-4 dark:bg-white/[0.05]">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-ink-muted dark:text-cream-100/80">
                Quoted Fare
              </span>
              <span className="tabular text-2xl font-extrabold text-forest dark:text-cream-50">
                {naira(c.quoted_amount_kobo)}
              </span>
            </div>
          </div>
        )}

        {c.status === "quoted" && data.payment && (
          <Button
            size="xl"
            block
            className="mt-5"
            loading={paying}
            loadingText="Opening checkout…"
            onClick={() => void handlePay()}
          >
            <CreditCard aria-hidden />
            Pay {naira(c.quoted_amount_kobo)} now
          </Button>
        )}

        {c.status === "confirmed" && (
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-moss/10 p-3 text-sm font-semibold text-forest dark:bg-leaf/15 dark:text-cream-50">
            <CheckCircle2 className="size-4 text-moss dark:text-leaf" aria-hidden />
            Booking paid &amp; confirmed
          </div>
        )}

        <div className="mt-6 flex justify-center">
          <Link
            href="/charter/lookup"
            className="text-xs font-semibold text-ink-soft hover:text-forest dark:text-cream-100/70"
          >
            Look up another charter &rarr;
          </Link>
        </div>
      </Card>
    </div>
  );
}
