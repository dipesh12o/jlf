export interface Testimonial {
  id: string;
  memberName: string;
  businessName: string;
  category?: string;
  quote: string;
}

/**
 * Genuine JLF member testimonials.
 * The Testimonials section remains hidden while this array is empty.
 */
export const testimonialsData: Testimonial[] = [];
