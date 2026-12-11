const WORKHORSE_MIN = 115;
const WORKHORSE_MAX = 220;
const HEAVY_MIN = 225;

export const BUCKETS = [
  { id: 'hammer', name: 'Heavy', description: `${HEAVY_MIN} pts and up` },
  { id: 'workhorse', name: 'Workhorse', description: `${WORKHORSE_MIN} to ${WORKHORSE_MAX} pts` },
  { id: 'utility', name: 'Utility', description: `Under ${WORKHORSE_MIN} pts` },
  { id: 'enhancements', name: 'Enhancements & Upgrades', description: 'Detachment enhancements & upgrades' },
] as const;
export type BucketId = typeof BUCKETS[number]['id'];
export function bucketForPoints(points: number): BucketId | undefined {
  if (points < WORKHORSE_MIN) return 'utility';
  if (points <= WORKHORSE_MAX) return 'workhorse';
  if (points >= HEAVY_MIN) return 'hammer';
}

// Buckets from before the Hammer/Workhorse/Utility split, mapped by role when old saves load.
export const LEGACY_BUCKETS: Record<string, BucketId> = { characters: 'workhorse', shooting: 'hammer', melee: 'hammer', support: 'utility' };
export type ArmyEntry = { instanceId: string; unitId: string; optionId: string; bucket: BucketId; upgrades?: { upgradeId: string; quantity: number }[] };
export type ArmyList = { targetPoints: number; munitorumId: string; entries: ArmyEntry[] };
export const DEFAULT_POINTS_LIMIT = 2000;
export const STORAGE_KEY = 'warhammer-list-builder:v1';
