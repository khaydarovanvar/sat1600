/* IELTS sample mock tests, built from the SAT1600 sample sets. Shorter than the real test: the app says so. */
import type { IeltsModule } from "../ielts";

export type MockSection = "listening" | "reading" | "writing" | "speaking";
export interface IeltsMock {
  id: string;
  module: IeltsModule;
  title: string;
  listening: string[];
  reading: string[];
  writing: [string, string];
  speaking: [string, string, string];
}

export const IELTS_MOCKS: IeltsMock[] = [
  {
    id: "mock-ac-1", module: "academic", title: "Academic sample mock 1",
    listening: ["l-bikes", "l-library"], reading: ["r-bees", "r-ice"],
    writing: ["w1a-commute", "w2-online"], speaking: ["s1-home", "s2-teacher", "s3-education"],
  },
  {
    id: "mock-gt-1", module: "general", title: "General Training sample mock 1",
    listening: ["l-bikes", "l-library"], reading: ["r-courses"],
    writing: ["w1g-neighbour", "w2-work"], speaking: ["s1-free", "s2-place", "s3-cities"],
  },
];
export const MOCK_BY_ID: Record<string, IeltsMock> = Object.fromEntries(IELTS_MOCKS.map((m) => [m.id, m]));
/** The real test's timing, shown in the format strip. */
export const REAL_FORMAT: { s: MockSection; min: string; parts: string }[] = [
  { s: "listening", min: "30", parts: "4 · 40" },
  { s: "reading", min: "60", parts: "3 · 40" },
  { s: "writing", min: "60", parts: "Task 1 + Task 2" },
  { s: "speaking", min: "11–14", parts: "Part 1 · 2 · 3" },
];
