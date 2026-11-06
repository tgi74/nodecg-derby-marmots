/**
 * This is a file where the schema types can be re-exported properly.
 * This is for convenience; nothing is different if referenced from their files directly.
 * Also see index.d.ts for a "grouped" re-export of this as well.
 */

export type ArrayElement<T> = T extends (infer U)[] ? U : never;

export type { Configschema } from './schemas/configschema.d.ts';
export type { StreamReplicant } from './schemas/streamReplicant.d.ts';
export type { CarolinaReplicant } from './schemas/carolinaReplicant.d.ts';
export type { MusicReplicant } from './schemas/musicReplicant.d.ts';
export type { DerbyDisplayReplicant } from './schemas/derbyDisplayReplicant.d.ts';
export type { TournamentConfigReplicant } from './schemas/tournamentConfigReplicant.d.ts';
