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
  mode: 'api' | 'unconfigured';
  referenceId: string;
  formattedSummary: string;
}

function buildApplicationSummary(payload: MembershipApplicationPayload): string {
  const lines = [
    'JLF — JHUNJHUNU LEADERS FORUM MEMBERSHIP APPLICATION',
    '--------------------------------------------------',
    `Full Name: ${payload.fullName.trim()}`,
    `Mobile Number: ${payload.mobileNumber.trim()}`,
    `Email Address: ${payload.email.trim()}`,
    `Business Name: ${payload.businessName.trim()}`,
    `Category / Industry: ${payload.businessCategory.trim()}`,
    `Business Age: ${payload.businessAge}`,
    `Office / Business Address: ${payload.officeAddress.trim()}`,
  ];

  if (payload.businessRegistrationNumber.trim()) {
    lines.push(`Registration Number: ${payload.businessRegistrationNumber.trim()}`);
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
    lines.push(`Logo File Selected: ${payload.businessLogoName}`);
  }
  if (payload.dateOfBirth) {
    lines.push(`Date of Birth: ${payload.dateOfBirth}`);
  }
  if (payload.anniversary) {
    lines.push(`Anniversary: ${payload.anniversary}`);
  }
  lines.push(`Member of Another Referral Group: ${payload.otherNetworkingGroup}`);

  return lines.join('\n');
}

/**
 * Prepares and submits a JLF membership application.
 * When VITE_MEMBERSHIP_ENDPOINT is configured, posts JSON to the backend.
 * When no backend endpoint is configured, validates and formats the application
 * honestly without pretending it has been stored on a server.
 */
export async function submitMembershipApplication(
  payload: MembershipApplicationPayload
): Promise<MembershipSubmissionResult> {
  const endpoint = import.meta.env.VITE_MEMBERSHIP_ENDPOINT as string | undefined;
  const referenceId = `JLF-APP-${Date.now().toString().slice(-6)}`;
  const formattedSummary = buildApplicationSummary(payload);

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
      formattedSummary,
    };
  }

  return {
    mode: 'unconfigured',
    referenceId,
    formattedSummary,
  };
}
