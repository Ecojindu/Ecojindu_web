import { Quote, ThumbsUp } from "lucide-react";

interface Review {
  name: string;
  title: string;
  comment: string;
}

const REVIEWS: Review[] = [
  {
    name: "Dr. Jude O.",
    title: "Medical Consultant",
    comment:
      "Catching my morning flight from Sam Mbakwe used to be stressful with unpredictable cabs. eShuttle was punctual at Nnenna Otti terminal at 6:15 AM sharp. The EV was silent, spotless, and cool. Arrived with plenty of time for check-in.",
  },
  {
    name: "Amaka N.",
    title: "Business Executive",
    comment:
      "Uploading my flight ticket and getting an instant matched departure schedule was effortless. Zero engine vibration, courteous driver, and instant QR boarding. Truly modern transit for the South-East.",
  },
  {
    name: "Engr. Kalu E.",
    title: "Frequent Flyer",
    comment:
      "I travel twice a month for project deliveries in Abuja and Lagos. The 11-ride subscription pass is cost-effective and saves time. Three taps on my phone and I'm ready to board. Outstanding service!",
  },
];

export function HomeReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-b border-cream-300/80 bg-cream-50 py-12 sm:py-16 lg:py-20 dark:border-white/10 dark:bg-[var(--page-bg)]"
      aria-labelledby="reviews-heading"
    >
      <div className="container">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-section px-3.5 py-1 text-xs font-bold text-hero-tint">
            <ThumbsUp className="size-3.5" aria-hidden />
            Passenger Feedback
          </span>
          <h2
            id="reviews-heading"
            className="mt-3 text-display-sm font-extrabold tracking-tight text-hero-tint sm:text-display-md dark:text-white"
          >
            What Our Passengers Say
          </h2>
          <p className="mt-2 text-sm text-hero-tint/80 sm:text-base dark:text-white/75">
            Real experiences from daily commuters, business executives, and frequent airport flyers.
          </p>
        </div>

        {/* Reviews Grid — hero-tint cards matching the user sketch */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-hero-tint p-6 sm:p-8 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl border border-white/10"
            >
              <div>
                {/* Top Quote Icon in White */}
                <div className="text-white">
                  <Quote className="size-9 sm:size-10 text-white fill-white/20 stroke-[1.5]" aria-hidden="true" />
                </div>

                {/* Review Body Text in White */}
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/95">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              {/* White Divider Line & Author Info */}
              <div className="mt-6 border-t border-white/20 pt-5">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {review.name}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-white/80 font-medium">
                  {review.title}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
