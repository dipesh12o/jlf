export const JLF_WHATSAPP_NUMBER = '917891297173';

export interface MembershipApplicationPayload {
  fullName: string;
  mobileNumber: string;
  email: string;
  businessName: string;
  businessCategory: string;
  businessAge: string;
  officeAddress: string;
  businessRegistrationNumber: string;
  websiteUrl: string;
  socialMediaLinks: string;
  businessDescription: string;
  businessLogoName?: string;
  dateOfBirth: string;
  anniversary: string;
  otherNetworkingGroup: 'Yes' | 'No' | '';
  guidelinesAccepted: boolean;
}

export interface MembershipSubmissionResult {
  mode: 'api' | 'whatsapp';
  referenceId: string;
  whatsappMessage: string;
  whatsappUrl: string;
}

export function buildWhatsAppApplicationMessage(
  payload: MembershipApplicationPayload
): string {
  const lines: string[] = [
    '*NEW JLF MEMBERSHIP APPLICATION*',
    '',
    '*Applicant Details*',
    `Full Name: ${payload.fullName.trim()}`,
    `Mobile Number: ${payload.mobileNumber.trim()}`,
    `Email: ${payload.email.trim()}`,
    '',
    '*Business Details*',
    `Business Name: ${payload.businessName.trim()}`,
    `Business Category: ${payload.businessCategory.trim()}`,
    `Business Age: ${payload.businessAge}`,
    `Business Address: ${payload.officeAddress.trim()}`,
  ];

  if (payload.businessRegistrationNumber.trim()) {
    lines.push(`Business Registration Number: ${payload.businessRegistrationNumber.trim()}`);
  }
  if (payload.websiteUrl.trim()) {
    lines.push(`Website: ${payload.websiteUrl.trim()}`);
  }
  if (payload.socialMediaLinks.trim()) {
    lines.push(`Social Media: ${payload.socialMediaLinks.trim()}`);
  }
  if (payload.businessDescription.trim()) {
    lines.push(`Business Description: ${payload.businessDescription.trim()}`);
  }
  if (payload.businessLogoName) {
    lines.push(`Business Logo Selected: ${payload.businessLogoName} (please attach in chat if needed)`);
  }

  lines.push('');
  lines.push('*Personal Details*');
  lines.push(`Date of Birth: ${payload.dateOfBirth || 'Not provided'}`);
  if (payload.anniversary) {
    lines.push(`Anniversary: ${payload.anniversary}`);
  }

  lines.push('');
  lines.push('*Networking Details*');
  lines.push(`Member of another referral-based group: ${payload.otherNetworkingGroup}`);
  lines.push('');
  lines.push('*Application Submitted Through*');
  lines.push('JLF Website Membership Form');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${JLF_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Prepares a JLF membership application for WhatsApp Click-to-Chat submission.
 * If VITE_MEMBERSHIP_ENDPOINT is configured, also posts JSON to the backend.
 */
export async function submitMembershipApplication(
  payload: MembershipApplicationPayload
): Promise<MembershipSubmissionResult> {
  const endpoint = import.meta.env.VITE_MEMBERSHIP_ENDPOINT as string | undefined;
  const referenceId = `JLF-APP-${Date.now().toString().slice(-6)}`;
  const whatsappMessage = buildWhatsAppApplicationMessage(payload);
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        referenceId,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(
        'Unable to submit your membership application right now. Please try again shortly.'
      );
    }

    return {
      mode: 'api',
      referenceId,
      whatsappMessage,
      whatsappUrl,
    };
  }

  return {
    mode: 'whatsapp',
    referenceId,
    whatsappMessage,
    whatsappUrl,
  };
}
