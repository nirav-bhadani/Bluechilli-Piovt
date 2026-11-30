import { Briefcase, HeartHandshake, MapPin, School } from "lucide-react";

/** Suggestion cards in the hero chat (empty state). */
export const HERO_SUGGESTIONS = [
  { icon: School, label: "What does Pivot do?" },
  { icon: HeartHandshake, label: "Is Pivot right for my child?" },
  { icon: MapPin, label: "Where are your schools?" },
  { icon: Briefcase, label: "Tell me about careers at Pivot" },
];

/** "Popular questions" in the full chat panel sidebar (desktop). */
export const POPULAR = [
  "What does Pivot do?",
  "Is Pivot right for my child?",
  "How does the admissions process work?",
  "How do local authorities request a consultation?",
  "What outcomes do your learners achieve?",
  "How do I book a visit?",
];

/** Suggestions in the full chat panel on smaller screens (no sidebar). */
export const MOBILE_SUGGESTIONS = [
  "What does Pivot do?",
  "Is Pivot right for my child?",
  "Where are your schools?",
  "How do I book a visit?",
];
