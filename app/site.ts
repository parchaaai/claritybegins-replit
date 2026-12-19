// Shared site facts. Change a number or route here and every page follows.

export const CAREER_COUNT = 360;

export const routes = {
  home: "/",
  test: "/test",
  careers: "/careers",
  tryCareer: "/try",
  schools: "/schools",
  mentors: "/mentors",
  why: "/why-claritybegins",
} as const;

export const nav = [
  { href: routes.test, label: "Take the test" },
  { href: routes.careers, label: "World of Careers" },
  { href: routes.tryCareer, label: "Try a Career" },
  { href: routes.schools, label: "Schools & Colleges" },
  { href: routes.mentors, label: "Mentors" },
  { href: routes.why, label: "Why ClarityBegins" },
];

export const PRIMARY_CTA = "Explore My Options";
