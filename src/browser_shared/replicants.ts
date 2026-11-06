import { useReplicant } from 'nodecg-vue-composable';
import type { Schemas } from '../types';

// YOU MUST CHANGE THIS TO YOUR BUNDLE'S NAME!
const thisBundle = 'nodecg-derby-marmots';

/**
 * This is where you can declare all of your replicants to import easily into other (browser based) files.
 * "useReplicant" is a helper composable to make accessing/modifying replicants easier.
 * For more information see https://github.com/Dan-Shields/nodecg-vue-composable
 */
export const streamReplicant = useReplicant<Schemas.StreamReplicant>('streamReplicant', thisBundle);
export const carolinaReplicant = useReplicant<Schemas.CarolinaReplicant>('carolinaReplicant', thisBundle);
export const musicReplicant = useReplicant<Schemas.MusicReplicant>('musicReplicant', thisBundle);
export const derbyDisplayReplicant = useReplicant<Schemas.DerbyDisplayReplicant>('derbyDisplayReplicant', thisBundle);
export const tournamentConfigReplicant = useReplicant<Schemas.TournamentConfigReplicant>('tournamentConfigReplicant', thisBundle);
