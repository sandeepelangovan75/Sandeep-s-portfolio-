import { siteConfig } from '../config/site';
import type { ContactFormValues } from '../utils/validation';

export interface ContactSubmissionResult {
  mode: 'endpoint' | 'mailto';
  ok: boolean;
  message: string;
  mailtoHref?: string;
  formattedSummary: string;
}

export function formatEnquiryBrief(values: ContactFormValues): string {
  const lines = [
    `Enquiry Type: ${values.enquiryType.toUpperCase()}`,
    `From: ${values.name.trim()} <${values.email.trim()}>`,
  ];
  if (values.enquiryType === 'freelance' && values.serviceInterest.trim()) {
    lines.push(`Service Requested: ${values.serviceInterest.trim()}`);
  }
  if (values.timeline.trim()) {
    lines.push(`Target Timeline: ${values.timeline.trim()}`);
  }
  lines.push(`Subject: ${values.subject.trim()}`, '', values.message.trim());
  return lines.join('\n');
}

export function buildMailtoHref(values: ContactFormValues): string {
  const subjectPrefix =
    values.enquiryType === 'freelance'
      ? '[Freelance Enquiry]'
      : values.enquiryType === 'opportunity'
        ? '[Role / Opportunity]'
        : '[HELIO DRAKON Contact]';
  const subject = encodeURIComponent(`${subjectPrefix} ${values.subject.trim()}`);
  const body = encodeURIComponent(formatEnquiryBrief(values));
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
}

export async function submitContactEnquiry(
  values: ContactFormValues,
): Promise<ContactSubmissionResult> {
  // Reject automated honeypot submissions silently without claiming delivery
  if (values.website.trim().length > 0) {
    return {
      mode: 'endpoint',
      ok: false,
      message: 'Submission could not be verified. Please send directly via email.',
      formattedSummary: formatEnquiryBrief(values),
    };
  }

  const formattedSummary = formatEnquiryBrief(values);
  const mailtoHref = buildMailtoHref(values);

  // If a real third-party form endpoint is configured (e.g., Formspree / Web3Forms), post genuinely
  if (siteConfig.contactEndpoint) {
    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          enquiryType: values.enquiryType,
          serviceInterest: values.serviceInterest.trim() || undefined,
          timeline: values.timeline.trim() || undefined,
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        return {
          mode: 'endpoint',
          ok: false,
          mailtoHref,
          formattedSummary,
          message: `The form endpoint returned status ${response.status}. You can still send your enquiry directly via your email client below.`,
        };
      }

      return {
        mode: 'endpoint',
        ok: true,
        formattedSummary,
        message: 'Your enquiry has been delivered to Sandeep Elangovan.',
      };
    } catch {
      return {
        mode: 'endpoint',
        ok: false,
        mailtoHref,
        formattedSummary,
        message:
          'Network request failed while reaching the form endpoint. Use the direct email draft below so your message is not lost.',
      };
    }
  }

  // Honest client-only fallback: never fabricate a fake backend confirmation
  return {
    mode: 'mailto',
    ok: true,
    mailtoHref,
    formattedSummary,
    message:
      'Your enquiry has been validated and prepared. Click "Open Email Client" to dispatch it directly to Sandeep Elangovan, or copy the formatted brief.',
  };
}
