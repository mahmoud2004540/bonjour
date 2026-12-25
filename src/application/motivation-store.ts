/**
 * Study-day tracking. Records only that the learner actually studied on a
 * given day; no points and no invented minutes.
 */

import type { LearnerProfile } from "@/domain/types";
import { getStoredProfile, saveProfile } from "./learner-store";

function dayKey(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export function hasStudiedToday(profile: LearnerProfile): boolean {
  return profile.lastStudyDate === dayKey();
}

/** Stored streak, or 0 once a full day was missed. */
export function getCurrentStreak(profile: LearnerProfile): number {
  const alive = profile.lastStudyDate === dayKey() || profile.lastStudyDate === dayKey(-1);
  return alive ? (profile.streakDays ?? 0) : 0;
}

/** Call when the learner completes a real activity. */
export function recordStudyActivity(): void {
  const profile = getStoredProfile();
  if (!profile) return;

  const today = dayKey();
  if (profile.lastStudyDate === today) return;

  profile.streakDays = getCurrentStreak(profile) + 1;
  profile.lastStudyDate = today;

  saveProfile(profile);
}
