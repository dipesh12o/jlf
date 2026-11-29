export interface CoreTeamMember {
  id: string;
  name: string;
  designation: string;
  businessName?: string;
  businessSlug?: string;
  intro?: string;
  image?: string;
}

/**
 * Officially confirmed Core Team members.
 * Add confirmed Core Team appointments here without modifying page layouts.
 */
export const coreTeamMembers: CoreTeamMember[] = [];
