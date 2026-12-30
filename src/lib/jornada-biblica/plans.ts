import type { BibleJourney, JourneyPlanDays } from './types';

export { createJourneySchedule, isJourneyPlanDays } from './plan-utils';

export function createJourney(
  id: string,
  planDays: JourneyPlanDays,
  startedOn: string,
  createdAt: string,
): BibleJourney {
  return {
    id,
    planDays,
    planVersion: 1,
    startedOn,
    createdAt,
    progress: [],
    notes: [],
    history: [],
  };
}
