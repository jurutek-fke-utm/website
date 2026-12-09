import type { Activity } from "../types";

// SAMPLE DATA. Replace these with real events. Each entry shows how a card is filled.
export const activities: Activity[] = [
  {
    id: "sample-iot",
    title: "IoT Weather Station Workshop",
    date: "2026-10-18",
    category: "Technical",
    recap:
      "Students wired a sensor node, sent readings to a dashboard, and left with a working station to take home.",
    speakers: [{ name: "Speaker name", credentials: "Title, organisation" }],
    photos: [],
    materials: [],
    demo: true,
  },
  {
    id: "sample-resume",
    title: "Resume Review Clinic",
    date: "2026-09-12",
    category: "Career",
    recap: "A review session where recruiters marked up real resumes and explained what they look for.",
    speakers: [{ name: "Speaker name", credentials: "Recruiter, company" }],
    photos: [],
    demo: true,
  },
  {
    id: "sample-plant",
    title: "Industrial Visit to a Power Plant",
    date: "2026-08-05",
    category: "Industry",
    recap: "A guided tour of the plant's control room and substation, followed by a Q&A with the engineers.",
    speakers: [{ name: "Speaker name", credentials: "Engineer, company" }],
    photos: [],
    youtubeId: undefined,
    demo: true,
  },
  {
    id: "sample-circuits",
    title: "Circuit Analysis Revision Clinic",
    date: "2026-07-22",
    category: "Academic",
    recap: "A revision session on nodal analysis and transient response, using past-year questions.",
    speakers: [{ name: "Speaker name", credentials: "Lecturer or senior student" }],
    photos: [],
    demo: true,
  },
];
