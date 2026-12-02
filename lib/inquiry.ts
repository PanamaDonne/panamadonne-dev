export const ENGAGEMENT_IDS = ["build", "lead", "rescue", "unsure"] as const;

export type Engagement = (typeof ENGAGEMENT_IDS)[number];

export type Inquiry = {
  name: string;
  email: string;
  company: string;
  engagement: Engagement | "";
  timing: string;
  message: string;
};

export type InquiryField = "name" | "email" | "engagement" | "message";

export type InquiryErrors = Partial<Record<InquiryField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 4000;

export function emptyInquiry(): Inquiry {
  return {
    name: "",
    email: "",
    company: "",
    engagement: "",
    timing: "",
    message: "",
  };
}

export function engagementLabel(id: Engagement): string {
  switch (id) {
    case "build":
      return "Build";
    case "lead":
      return "Embedded";
    case "rescue":
      return "Rescue";
    case "unsure":
      return "Not sure yet";
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

export function engagementHint(id: Engagement): string {
  switch (id) {
    case "build":
      return "A defined slice, through to a release.";
    case "lead":
      return "A few days a week inside your team.";
    case "rescue":
      return "The app is stuck. Start with a plan.";
    case "unsure":
      return "You know the problem. The shape can wait.";
    default: {
      const exhaustive: never = id;
      return exhaustive;
    }
  }
}

export const ENGAGEMENTS: { id: Engagement; label: string; hint: string }[] =
  ENGAGEMENT_IDS.map((id) => ({
    id,
    label: engagementLabel(id),
    hint: engagementHint(id),
  }));

export function validateInquiry(inquiry: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {};

  if (inquiry.name.trim().length === 0) {
    errors.name = "Add your name.";
  }

  const email = inquiry.email.trim();
  if (email.length === 0) {
    errors.email = "Add an email I can reply to.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "That email looks incomplete.";
  }

  if (inquiry.engagement === "") {
    errors.engagement = "Choose a shape. Not sure yet is welcome.";
  }

  const message = inquiry.message.trim();
  if (message.length === 0) {
    errors.message = "Say what you are trying to ship.";
  } else if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message =
      "Keep the note under a few paragraphs. We can go into detail on a call.";
  }

  return errors;
}

export type ComposedInquiry = {
  to: string;
  subject: string;
  body: string;
  href: string;
};

export function composeInquiry(
  inquiry: Inquiry,
  to: string,
): ComposedInquiry | null {
  if (Object.keys(validateInquiry(inquiry)).length > 0) {
    return null;
  }

  if (inquiry.engagement === "") {
    return null;
  }

  const subject = `January 2027 — ${engagementLabel(inquiry.engagement)} — ${inquiry.name.trim()}`;
  const lines = [
    `Name: ${inquiry.name.trim()}`,
    `Email: ${inquiry.email.trim()}`,
    inquiry.company.trim().length > 0
      ? `Company: ${inquiry.company.trim()}`
      : null,
    `Shape: ${engagementLabel(inquiry.engagement)}`,
    inquiry.timing.trim().length > 0
      ? `Timing: ${inquiry.timing.trim()}`
      : null,
    "",
    inquiry.message.trim(),
  ].filter((line): line is string => line !== null);

  const body = lines.join("\n");
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { to, subject, body, href };
}
