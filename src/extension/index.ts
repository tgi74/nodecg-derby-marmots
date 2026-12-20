import type { NodeCGServerAPI } from '../types/index.js';
import { set } from './util/nodecg.js';

export default async (nodecg: NodeCGServerAPI) => {
  /**
   * Because of how top-level `import`s work, it helps to use `import`s here
   * to force things to be loaded *after* the NodeCG context is set.
   */
  set(nodecg); // set nodecg "context" before anything else
  await import('./util/replicants.js'); // make sure replicants are set up
  await import('./matches.js');
  await import('./obs.js');
  await import('./carolina.js');
  await import('./music-playlist.js');
  await import('./display-info-section.js');
  await import('./display-banner-section.js');
};
