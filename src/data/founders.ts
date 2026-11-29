import { getMemberById, type MemberBusiness } from './members';

export interface FounderProfile {
  id: string;
  name: string;
  initials: string;
  designation: string;
  roleType: 'Founder' | 'Co-Founder';
  image?: string;
  bio?: string;
  associatedBusinessId: string;
  leadershipMessage?: string;
}

export const foundersData: FounderProfile[] = [
  {
    id: 'praveen-janu',
    name: 'Mr. Praveen Janu',
    initials: 'PJ',
    designation: 'Founder — Jhunjhunu Leaders Forum',
    roleType: 'Founder',
    associatedBusinessId: 'member-dhobilite',
  },
  {
    id: 'ajay-jangir',
    name: 'Mr. Ajay Jangir',
    initials: 'AJ',
    designation: 'Co-Founder — Jhunjhunu Leaders Forum',
    roleType: 'Co-Founder',
    associatedBusinessId: 'member-shri-navrang-jewellers',
  },
  {
    id: 'hemant-jangir',
    name: 'Mr. Hemant Jangir',
    initials: 'HJ',
    designation: 'Co-Founder — Jhunjhunu Leaders Forum',
    roleType: 'Co-Founder',
    associatedBusinessId: 'member-the-car-bath',
  },
];

export function getFounderBusiness(founder: FounderProfile): MemberBusiness | undefined {
  return getMemberById(founder.associatedBusinessId);
}
