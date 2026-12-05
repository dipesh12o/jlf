import { usePageMeta } from '../hooks/usePageMeta';
import { EventsSection } from '../components/EventsSection';
import { CtaSection } from '../components/CtaSection';

export function EventsPage() {
  usePageMeta({
    title: 'Events & Activities | JLF — Jhunjhunu Leaders Forum',
    description:
      'Explore Jhunjhunu Leaders Forum (JLF) events and community activities including the JLF Grand Launch Celebration, Blood Donation Camp, and Yoga Day Celebration.',
  });

  return (
    <div>
      <EventsSection />

      <CtaSection />
    </div>
  );
}
