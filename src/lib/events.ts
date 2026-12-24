export type EventKind = "Workshop" | "Code Review" | "Hackathon" | "Community Call";

export interface CommunityEvent {
  id: string;
  title: string;
  /** ISO date and time, for example "2027-01-15T18:00:00Z". */
  date: string;
  description: string;
  kind: EventKind;
  /** Where it happens, for example "Discord · Stage voice channel". */
  location: string;
  /** Optional sign-up or stream link. */
  link?: string;
}

/**
 * Upcoming community sessions shown on /events.
 * Add entries here, soonest first. The page shows an empty state when none exist.
 */
export const events: CommunityEvent[] = [];

/** Past sessions, shown below upcoming ones. */
export const pastEvents: (CommunityEvent & { recordingUrl?: string })[] = [];
