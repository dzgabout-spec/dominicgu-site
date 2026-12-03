/** Every URL, email address and social handle on the site lives here. */

// TODO: replace with your real email address.
const email = 'dominic@example.com';

export const site = {
  name: 'Dominic Gu',
  title: 'Dominic Gu — Growth Operator for high-ticket service businesses',
  description:
    "I help founders of coaching, luxury service, and boutique professional firms build the relationship-based pipelines that actually drive revenue — not the attention metrics that don't.",

  // TODO: replace with the live URL after the first deploy, and again when you buy a domain.
  url: 'https://dominicgu-site.pages.dev',

  email,
  emailHref: `mailto:${email}`,

  // TODO: replace with your Cal.com or SavvyCal booking URL.
  bookingUrl: '#',
  // TODO: replace with your LinkedIn profile URL.
  linkedinUrl: '#',
  // TODO: replace with your Substack URL. Also used by "Full writing archive".
  substackUrl: '#',
  // TODO: replace with your Instagram profile URL.
  instagramUrl: '#',
};

export const navLinks = [
  { label: 'Work', href: '/#work' },
  { label: 'Approach', href: '/#approach' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Contact', href: '/#contact' },
];
