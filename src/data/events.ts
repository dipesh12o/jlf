export interface JlfEvent {
  id: string;
  title: string;
  date?: string;
  time?: string;
  venue?: string;
  specialGuest?: string;
  description: string[];
  image: string;
  imageAlt: string;
}

/**
 * JLF Events & Activities in reverse chronological order (newest first).
 */
export const eventsData: JlfEvent[] = [
  {
    id: 'event-jlf-grand-launch',
    title: 'Kesariya Raas Dandiya Night',
    date: '11 & 12 October 2026',
    venue: 'Modi World School, Samaspur Road, Jhunjhunu',
    specialGuest: 'Renuka Pawar',
    description: [
      'A beautiful evening filled with energy, excitement, family bonding, and the spirit of togetherness as JLF members came together for the official launch.',
      'The stage is set, the colours are ready, the beats are waiting, and Jhunjhunu is ready to RAAAS!',
    ],
    image: '/images/KesariyaRas.jpeg',
    imageAlt: 'JLF Grand Launch Celebration — Kesariya Ras stage with JLF members',
  },
  {
    id: 'event-tiranga-rally',
    title: 'Tiranga Rally',
    date: '15 August 2026',
    venue: 'Shaheed Smarak, Jhunjhunu',
    description: [
      'Ek Jhunjhunu, Ek Soch, Ek Bharat — JLF members and their families gathered at Shaheed Smarak, Jhunjhunu on Independence Day for the Tiranga Rally.',
      'Celebrating unity, respect, responsibility, and nation first — Hum Sab, Ek Tiranga.',
    ],
    image: '/images/TirangaRally.jpg',
    imageAlt: 'JLF Tiranga Rally — members and families gathered at Shaheed Smarak, Jhunjhunu',
  },
  {
    id: 'event-blood-donation-camp',
    title: 'Blood Donation Camp',
    date: 'Sunday, 19 July 2026',
    time: '10:00 AM – 5:00 PM',
    venue: 'Bachpan Hospital, Jhunjhunu',
    description: [
      'JLF organized a blood donation camp with the aim of encouraging people to contribute towards saving lives. The initiative brought people together to support a meaningful social cause and spread awareness about the importance of blood donation.',
    ],
    image: '/images/BloodDonation.jpeg',
    imageAlt: 'JLF Blood Donation Camp at Bachpan Hospital, Jhunjhunu',
  },
  {
    id: 'event-yoga-day-celebration',
    title: 'Yoga Day Celebration',
    description: [
      'JLF celebrated the spirit of health, wellness, and togetherness through a Yoga Day event. Members came together to promote the importance of yoga, physical fitness, mental well-being, and a healthier lifestyle.',
    ],
    image: '/images/YogaDay.jpeg',
    imageAlt: 'JLF Yoga Day Celebration — members practicing yoga together outdoors',
  },
];
