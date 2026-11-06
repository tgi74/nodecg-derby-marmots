import { nodecg } from "./util/nodecg.js";
import { tournamentConfigReplicant } from './util/replicants.js';

function tick() {
  const now = new Date();
  let best_match = 0;
  tournamentConfigReplicant.value.matches.forEach((match, i) => {
    if (!match.at)
      return;
    if (
      new Date(match.at).getTime() < now.getTime() && // match in the past
      new Date(match.at).getDate() == now.getDate()// Match the same day as current
    )
      best_match = i;
  });
  if (tournamentConfigReplicant.value.currentMatch == best_match)
    return;

  nodecg.log.info(`Updating current match from ${tournamentConfigReplicant.value.currentMatch} to ${best_match}!`)
  tournamentConfigReplicant.value.currentMatch = best_match;
}

setInterval(tick, 60000);
tick();
