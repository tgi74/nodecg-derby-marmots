import { derbyDisplayReplicant } from './util/replicants.js';

function get_all_banner_sections() {
  return derbyDisplayReplicant.value.bannerVisibleSections;
}

function banner_tick() {
  const sections = get_all_banner_sections();
  if (sections.length == 0) {
    derbyDisplayReplicant.value.bannerVisibleCurrentSection = undefined;
    return;
  }
  if (!derbyDisplayReplicant.value.bannerVisibleCurrentSection) {
    derbyDisplayReplicant.value.bannerVisibleCurrentSection = sections[0];
    return;
  }
  derbyDisplayReplicant.value.bannerVisibleCurrentSection = sections[(sections.indexOf(derbyDisplayReplicant.value.bannerVisibleCurrentSection) + 1) % sections.length];
}

setInterval(banner_tick, 6000);
