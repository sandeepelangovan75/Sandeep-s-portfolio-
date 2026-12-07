export type EnquiryType = 'general' | 'freelance' | 'opportunity';

export interface ContactFormValues {
  name: string;
  email: string;
  enquiryType: EnquiryType;
  serviceInterest: string;
  timeline: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.enquiryType === 'freelance' && !values.serviceInterest.trim()) {
    errors.serviceInterest = 'Please select the service you need.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a concise subject line.';
  } else if (values.subject.trim().length < 4) {
    errors.subject = 'Subject should be at least 4 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please describe your message or project brief.';
  } else if (values.message.trim().length < 20) {
    errors.message = 'Please include at least 20 characters so I have enough context to reply helpfully.';
  } else if (values.message.trim().length > 3000) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  return errors;
}
