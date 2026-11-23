// src/data/books.ts
// Single source of truth for the Books page and the home page books card.
// Update statuses here as drafts move along.

export type PublishedBook = {
  title: string;
  subtitle?: string;
  img: string;
  href: string;
  kind: "poetry" | "novel";
};

export const published: PublishedBook[] = [
  { kind: "novel", title: "Letters From Dale", img: "/images/fantasy.jpeg", href: "https://www.amazon.com/dp/B0FTY7DGJ7" },
  { kind: "poetry", title: "The Bradley Project Vol. 1", subtitle: "Fractured", img: "/images/poems1.jpg", href: "https://www.amazon.com/dp/B08RRFXNJ2" },
  { kind: "poetry", title: "The Bradley Project Vol. 2", subtitle: "Obscurity", img: "/images/poems2.jpg", href: "https://www.amazon.com/dp/B09X1RDJH4" },
  { kind: "poetry", title: "The Bradley Project Vol. 3", subtitle: "Mending What's Broken", img: "/images/poems3.jpg", href: "https://www.amazon.com/dp/B0CQX6S55S" },
  { kind: "poetry", title: "The Bradley Project Vol. 4", subtitle: "Make It Worth It", img: "/images/poetry4.png", href: "https://www.amazon.com/dp/B0FZSGTX1G" },
];

/** The next book out. Shown as the featured card with a "tell me when" sign-up. */
export const comingNext = {
  title: "The Trial of Wren's Hollow",
  status: "Final edits",
  genre: "Historical fiction",
  premise:
    "In 1600s Massachusetts, three women healers are hanged as witches to bury the town council's own crimes. Centuries later, their descendant Eleanor Thorne sets the record straight.",
};

export type WorkInProgress = {
  title: string;
  note?: string; // e.g. "Working title", "Trilogy"
  status: string;
  /** 0–100, rough sense of how far along. Drives the progress bar. */
  progress: number;
  premise?: string; // add a one-liner when ready
};

export const inProgress: WorkInProgress[] = [
  { title: "The Syn", note: "Trilogy", status: "Book 1 in rewrites · Book 2 drafted · Book 3 planned", progress: 45 },
  { title: "The Middle Is For You", status: "First draft in progress", progress: 25 },
  { title: "Xochi", note: "Working title", status: "First draft in progress", progress: 20 },
  { title: "The Threshold Series", note: "Five books", status: "Drafting book 1", progress: 10 },
];
