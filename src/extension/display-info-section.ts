import { derbyDisplayReplicant, tournamentConfigReplicant } from './util/replicants.js';

function get_all_info_sections() {
  const sections: string[] = [];

  for (const sec of derbyDisplayReplicant.value.infoVisibleSections ?? []) {
    if (sec == 'roster') {
      for (const i of tournamentConfigReplicant.value.teams.keys())
        sections.push(`roster-${i}`)
      continue;
    }
    sections.push(sec);
  }
  return sections;
}

function info_tick() {
  const sections = get_all_info_sections();
  if (sections.length == 0) {
    derbyDisplayReplicant.value.infoVisibleCurrentSection = undefined;
    return;
  }
  if (!derbyDisplayReplicant.value.infoVisibleCurrentSection) {
    derbyDisplayReplicant.value.infoVisibleCurrentSection = sections[0];
    return;
  }
  derbyDisplayReplicant.value.infoVisibleCurrentSection = sections[(sections.indexOf(derbyDisplayReplicant.value.infoVisibleCurrentSection) + 1) % sections.length];
}

setInterval(info_tick, 15200);
