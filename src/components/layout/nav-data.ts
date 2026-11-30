import { pivot } from "@/lib/site";

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

const school = (name: string, slug: string): NavItem[] => [
  { label: `${name} — Facilities`, href: pivot(`/our-schools/${slug}/${slug}-facilities/`) },
  { label: `${name} — Curriculum`, href: pivot(`/our-schools/${slug}/${slug}-curriculum/`) },
  {
    label: `${name} — Therapeutic support`,
    href: pivot(`/our-schools/${slug}/${slug}-therapeutic-support/`),
  },
  {
    label: `${name} — Key information`,
    href: pivot(`/our-schools/${slug}/${slug}-key-information/`),
  },
];

/** Primary menu, as on pivot-group.uk. Every link goes to the live site. */
export const NAV: NavItem[] = [
  {
    label: "About Pivot",
    href: pivot("/about-pivot/"),
    children: [
      { label: "Our Story", href: pivot("/about-pivot/our-story/") },
      { label: "The 2030 Charter", href: pivot("/about-pivot/the-2030-charter/") },
      { label: "Leadership team", href: pivot("/about-pivot/leadership-team/") },
      { label: "Safeguarding", href: pivot("/about-pivot/safeguarding/") },
      { label: "Policies", href: pivot("/about-pivot/policies/") },
      { label: "Inspection reports", href: pivot("/about-pivot/inspection-reports/") },
    ],
  },
  {
    label: "Our Schools",
    href: pivot("/our-schools/"),
    children: [
      {
        label: "Pivot Leeds East",
        href: pivot("/our-schools/pivot-leeds/"),
        children: school("Pivot Leeds", "pivot-leeds"),
      },
      {
        label: "Pivot Kirklees",
        href: pivot("/our-schools/pivot-kirklees/"),
        children: school("Pivot Kirklees", "pivot-kirklees"),
      },
      { label: "Term Dates", href: pivot("/term-dates/") },
    ],
  },
  {
    label: "Our Approach",
    href: pivot("/our-approach/"),
    children: [
      { label: "Who We Support", href: pivot("/our-approach/who-we-support/") },
      { label: "Assessment & placement", href: pivot("/our-approach/assessment-placement/") },
      { label: "Curriculum & pathways", href: pivot("/our-approach/curriculum-pathways/") },
      { label: "Therapeutic support", href: pivot("/our-approach/therapeutic-support/") },
      { label: "Exams", href: pivot("/our-approach/exams/") },
      { label: "Careers guidance", href: pivot("/our-approach/careers-guidance/") },
      { label: "Outcomes & impact", href: pivot("/our-approach/outcomes-impact/") },
      { label: "Case studies", href: pivot("/our-approach/case-studies/") },
    ],
  },
  {
    label: "For Local Authorities",
    href: pivot("/for-local-authorities/"),
    children: [
      { label: "Why partner with Pivot", href: pivot("/for-local-authorities/why-partner/") },
      { label: "Consultation process", href: pivot("/for-local-authorities/referral-process/") },
      { label: "Outcomes & data", href: pivot("/for-local-authorities/outcomes-data/") },
      { label: "Commissioning information", href: pivot("/for-local-authorities/commissioning/") },
      {
        label: "Contact for consultations",
        href: pivot("/for-local-authorities/contact-referrals/"),
      },
    ],
  },
  {
    label: "For Parents & Carers",
    href: pivot("/for-parents-carers/"),
    children: [
      { label: "Is Pivot right for my child?", href: pivot("/for-parents-carers/is-pivot-right/") },
      { label: "What to expect", href: pivot("/for-parents-carers/what-to-expect/") },
      { label: "Admissions", href: pivot("/for-parents-carers/admissions-process/") },
      { label: "FAQs", href: pivot("/for-parents-carers/faqs/") },
      { label: "Parent testimonials", href: pivot("/for-parents-carers/testimonials/") },
    ],
  },
  {
    label: "Pivot Life",
    href: pivot("/pivot-life/"),
    children: [
      { label: "Learner voice", href: pivot("/pivot-life/learner-voice-2/") },
      { label: "Activities & enrichment", href: pivot("/pivot-life/activities-enrichment/") },
      { label: "Creative projects", href: pivot("/pivot-life/creative-projects/") },
      { label: "Celebrations", href: pivot("/pivot-life/celebrations/") },
      { label: "Staff stories", href: pivot("/pivot-life/staff-stories/") },
    ],
  },
  {
    label: "Newsroom",
    href: pivot("/newsroom/"),
    children: [
      { label: "Latest News", href: pivot("/newsroom/latest-news/") },
      { label: "Press releases", href: pivot("/newsroom/press-releases/") },
      { label: "Media coverage", href: pivot("/newsroom/media-coverage/") },
      { label: "Events & announcements", href: pivot("/newsroom/events-announcements/") },
      { label: "Thought leadership", href: pivot("/newsroom/thought-leadership/") },
    ],
  },
  {
    label: "Work For Us",
    href: pivot("/work-for-us/"),
    children: [
      { label: "Why work at Pivot", href: pivot("/work-for-us/why-work-here/") },
      { label: "Staff Development", href: pivot("/work-for-us/staff-development/") },
      { label: "Current Vacancies", href: pivot("/work-for-us/vacancies/") },
      {
        label: "Safeguarding & recruitment policy",
        href: pivot("/work-for-us/safeguarding-recruitment/"),
      },
    ],
  },
  {
    label: "Contact",
    href: pivot("/contact/"),
    children: [
      { label: "General Enquiries", href: pivot("/contact/general-enquiries/") },
      { label: "Admissions team", href: pivot("/contact/admissions-team/") },
      { label: "Book a visit", href: pivot("/contact/book-a-visit/") },
      { label: "Locations", href: pivot("/contact/locations/") },
      { label: "Safeguarding contact", href: pivot("/contact/safeguarding-contact/") },
    ],
  },
];
