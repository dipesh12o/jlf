export interface ContactFormPayload {
  name: string;
  phone: string;
  email: string;
  businessName: string;
  message: string;
  websiteHoneypot?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  mode: 'api' | 'local';
  referenceId: string;
  message: string;
}

/**
 * Submits a contact inquiry.
 * When VITE_CONTACT_ENDPOINT is configured, posts JSON directly to the backend.
 * Otherwise validates and simulates an asynchronous dispatch so the UI & states
 * are fully functional and ready for backend integration.
 */
export async function submitContactInquiry(
  payload: ContactFormPayload
): Promise<ContactSubmissionResult> {
  // Silent honeypot spam protection
  if (payload.websiteHoneypot && payload.websiteHoneypot.trim().length > 0) {
    return {
      ok: true,
      mode: 'local',
      referenceId: 'JLF-FILTERED',
      message: 'Thank you for your inquiry.',
    };
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        businessName: payload.businessName.trim(),
        message: payload.message.trim(),
        source: 'JLF Website Contact Form',
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error('Unable to send your inquiry right now. Please try again.');
    }

    return {
      ok: true,
      mode: 'api',
      referenceId: `JLF-${Date.now().toString().slice(-6)}`,
      message: 'Your inquiry has been received by Jhunjhunu Leaders Forum.',
    };
  }

  // Simulated network latency when backend endpoint is not yet configured
  await new Promise((resolve) => setTimeout(resolve, 700));

  return {
    ok: true,
    mode: 'local',
    referenceId: `JLF-${Date.now().toString().slice(-6)}`,
    message:
      'Thank you for reaching out to Jhunjhunu Leaders Forum. Your inquiry details have been recorded for review.',
  };
}
