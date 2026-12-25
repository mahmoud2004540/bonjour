import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getCurrentStreak, hasStudiedToday } from "@/application/motivation-store";
import type { LearnerProfile } from "@/domain/types";

const learner = (lastStudyDate?: string) => ({ streakDays: 4, lastStudyDate }) as LearnerProfile;

describe("study streak", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-03-10T12:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  it("counts while the last study day is today or yesterday", () => {
    expect(getCurrentStreak(learner("2026-03-10"))).toBe(4);
    expect(getCurrentStreak(learner("2026-03-09"))).toBe(4);
    expect(hasStudiedToday(learner("2026-03-10"))).toBe(true);
    expect(hasStudiedToday(learner("2026-03-09"))).toBe(false);
  });

  it("drops to zero after a missed day", () => {
    expect(getCurrentStreak(learner("2026-03-08"))).toBe(0);
    expect(getCurrentStreak(learner())).toBe(0);
  });
});
