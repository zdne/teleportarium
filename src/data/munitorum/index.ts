import snapshot from './space-marines-2026-09.json';
import interim from './space-marines-interim-2026-09.json';
import bloodAngels from './blood-angels-2026-09.json';
import october from './space-marines-2026-10.json';
import december from './space-marines-2026-12.json';
import emperorsChildren from './emperors-children-2026-12.json';
import type { Munitorum } from '../../types/munitorum';
export const munitorum: Munitorum = december;
// Register snapshots here, with provisional sources clearly labelled. First entry is the default.
export const munitorums: Munitorum[] = [munitorum, emperorsChildren, october, bloodAngels, snapshot, interim];
export function findMunitorum(id: string) { return munitorums.find(data => data.id === id); }
