import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { eventsData } from '../data/events';
import { Reveal } from './Reveal';

interface EventsSectionProps {
  showViewAll?: boolean;
  isStandalonePage?: boolean;
}

export function EventsSection({
  showViewAll = false,
  isStandalonePage = false,
}: EventsSectionProps) {
  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="border-b border-[#E2DDD3] bg-[#F2EFE8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!isStandalonePage && (
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A631E]">
                  Community &amp; Celebrations
                </span>
                <h2
                  id="events-heading"
                  className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#14191F] sm:text-4xl"
                >
                  Events &amp; Activities
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#525B66] sm:text-base">
                  Highlights from Jhunjhunu Leaders Forum&apos;s community gatherings, social
                  initiatives, and milestone celebrations.
                </p>
              </div>

              {showViewAll && (
                <Link
                  to="/events"
                  className="inline-flex shrink-0 items-center gap-2 border border-[#14191F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#14191F] transition-colors hover:bg-[#14191F] hover:text-[#FAF8F4]"
                >
                  <span>View All Events</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </Reveal>
        )}

        <div
          className={`${!isStandalonePage ? 'mt-10 ' : ''}grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3`}
        >
          {eventsData.map((event, idx) => (
            <Reveal key={event.id} delayMs={idx * 70}>
              <article className="group flex h-full flex-col overflow-hidden border border-[#E2DDD3] bg-[#FAF8F4] transition-all duration-300 hover:border-[#B8862D] hover:shadow-[0_14px_34px_rgba(20,25,31,0.06)]">
                {/* Event Image / Poster — full image preserved without cropping or distortion */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2DDD3] bg-[#14191F]">
                  <img
                    src={event.image}
                    alt={event.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Event Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl font-semibold leading-snug text-[#14191F] transition-colors group-hover:text-[#8A631E]">
                    {event.title}
                  </h3>

                  {/* Metadata rows — only render details that exist */}
                  {(event.date || event.time || event.venue || event.specialGuest) && (
                    <dl className="mt-4 space-y-2 border-y border-[#E2DDD3] py-3.5 text-xs text-[#3A424D]">
                      {event.date && (
                        <div className="flex items-start gap-2.5">
                          <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8862D]" />
                          <div>
                            <dt className="sr-only">Date</dt>
                            <dd className="font-medium text-[#14191F]">{event.date}</dd>
                          </div>
                        </div>
                      )}

                      {event.time && (
                        <div className="flex items-start gap-2.5">
                          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8862D]" />
                          <div>
                            <dt className="sr-only">Time</dt>
                            <dd>{event.time}</dd>
                          </div>
                        </div>
                      )}

                      {event.venue && (
                        <div className="flex items-start gap-2.5">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8862D]" />
                          <div>
                            <dt className="sr-only">Venue</dt>
                            <dd>{event.venue}</dd>
                          </div>
                        </div>
                      )}

                      {event.specialGuest && (
                        <div className="flex items-start gap-2.5">
                          
                          <div>
                            <dt className="sr-only">Special Guest</dt>
                            <dd>
                              <span className="font-semibold text-[#8A631E]">Special Guest:</span>{' '}
                              {event.specialGuest}
                            </dd>
                          </div>
                        </div>
                      )}
                    </dl>
                  )}

                  {/* Description */}
                  <div className="mt-4 flex-1 space-y-2.5 text-sm leading-relaxed text-[#525B66]">
                    {event.description.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
