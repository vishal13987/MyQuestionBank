import { CardProgress, UserStats } from '../types';

/**
 * SuperMemo-2 (SM-2) Spaced Repetition Algorithm
 * Rates are:
 * 1 - "Again" (Forgot, need immediate review)
 * 3 - "Hard" (Correct, but required severe effort)
 * 4 - "Good" (Correct, with some hesitation)
 * 5 - "Easy" (Correct, immediate recall)
 */
export function calculateSM2(
  quality: 1 | 3 | 4 | 5,
  currentRepetition: number,
  currentInterval: number,
  currentEase: number
): { interval: number; repetition: number; ease: number; status: 'New' | 'Learning' | 'Review' | 'Mastered' } {
  let interval = 1;
  let repetition = currentRepetition;
  let ease = currentEase;

  if (quality < 3) {
    // Forgot / Incorrect
    repetition = 0;
    interval = 1; // Review tomorrow (or soon)
  } else {
    // Correct
    if (repetition === 0) {
      interval = 1;
    } else if (repetition === 1) {
      interval = 4; // 4 days instead of 6 for faster active recall cycles
    } else {
      interval = Math.round(currentInterval * ease);
    }
    repetition += 1;
  }

  // Update ease factor
  ease = ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  ease = Math.max(1.3, ease); // Cap minimum ease at 1.3

  // Determine status
  let status: 'New' | 'Learning' | 'Review' | 'Mastered' = 'Learning';
  if (repetition === 0) {
    status = 'Learning';
  } else if (repetition >= 4) {
    status = 'Mastered';
  } else {
    status = 'Review';
  }

  return { interval, repetition, ease, status };
}

/**
 * Check and update study streak
 */
export function updateStreak(stats: UserStats): UserStats {
  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];

  if (!stats.lastActiveDate) {
    return {
      streak: 1,
      lastActiveDate: todayStr,
      totalReviews: stats.totalReviews
    };
  }

  const lastDate = new Date(stats.lastActiveDate);
  const diffTime = Math.abs(now.getTime() - lastDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let newStreak = stats.streak;
  if (diffDays === 1) {
    // Active on consecutive day
    newStreak += 1;
  } else if (diffDays > 1) {
    // Streak broken
    newStreak = 1;
  }

  return {
    streak: newStreak,
    lastActiveDate: todayStr,
    totalReviews: stats.totalReviews + 1
  };
}
