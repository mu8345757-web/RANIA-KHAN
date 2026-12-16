import {REVIEWS, SALON_INFO} from '../data/salonData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-background py-section border-t border-outline-variant">
      <div className="max-w-5xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col items-center gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-label text-label-lg text-primary uppercase tracking-widest">Client Love</span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
            What Our Clients Say
          </h2>

          <div className="mt-gutter-sm inline-flex flex-wrap items-center justify-center gap-gutter-md bg-surface-container-low border border-primary-container rounded-lg px-gutter-xl py-gutter-md">
            <span className="font-display text-display-md-mobile md:text-display-md text-primary tabular-nums leading-none">
              {SALON_INFO.rating}
            </span>
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-1 text-primary" aria-label="4.9 out of 5 stars">
                {Array.from({length: 5}).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined material-symbols-filled text-title-lg"
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="font-body text-body-md text-on-surface-variant tabular-nums">
                Total Reviews: {SALON_INFO.totalReviews}
              </span>
            </div>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="h-full bg-surface-container-low border border-outline-variant rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-primary" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({length: review.rating}).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined material-symbols-filled text-title-md"
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="material-symbols-outlined text-primary-container text-headline-md" aria-hidden="true">
                    format_quote
                  </span>
                </div>
                <p className="font-body text-body-lg text-on-surface text-pretty">&ldquo;{review.quote}&rdquo;</p>
              </div>
              <footer className="pt-gutter-sm border-t border-outline-variant">
                <p className="font-title text-title-md text-primary">— {review.author}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
