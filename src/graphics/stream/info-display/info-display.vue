<script setup lang="ts">
import { useInterval } from 'quasar';
import { ref, type Ref } from 'vue';
import RosterTeam from './rosters/roster-team.vue';
import Poster from './poster.vue';
import { tournamentConfigReplicant, derbyDisplayReplicant } from '../../../browser_shared/replicants';
import TimeToDerby from './time-to-derby.vue';

const { registerInterval } = useInterval()

const section: Ref<string | undefined> = ref(undefined);

function get_all_sections() {
  if (!derbyDisplayReplicant?.data)
    return [];
  const sections: string[] = [];

  for (const sec of derbyDisplayReplicant.data.infoVisibleSections ?? []) {
    if (sec == 'roster') {
      for (const i of tournamentConfigReplicant?.data?.teams.keys() ?? [])
        sections.push(`roster-${i}`)
      continue;
    }
    sections.push(sec);
  }
  return sections;
}

function tick() {
  const sections = get_all_sections();
  if (sections.length == 0) {
    section.value = undefined;
    return;
  }
  if (!section.value) {
    section.value = sections[0];
    return;
  }
  section.value = sections[(sections.indexOf(section.value) + 1) % sections.length];
}
registerInterval(tick, 15200);
setTimeout(tick, 100);
</script>

<template>
  <div
    v-if="tournamentConfigReplicant?.data && derbyDisplayReplicant?.data?.infoVisible"
    id="info-display-container"
  >
    <div
      v-for="team, i in tournamentConfigReplicant.data.teams"
      :key="team.name"
      style="height: 100%"
    >
      <transition name="slide-fade">
        <RosterTeam
          v-show="section == `roster-${i}`"
          :team="team"
        />
      </transition>
    </div>
    <transition name="slide-fade">
      <Poster v-show="section == 'poster'" />
    </transition>
    <transition name="slide-fade">
      <TimeToDerby v-show="section == 'time-to-derby'" />
    </transition>
  </div>
</template>

<style scoped>
#info-display-container>* {
    position: absolute;
    top: 0px;
    right: 0px;
    width: 100%;
    height: 100%;
}
.slide-fade-enter-active {
  transition: all 0.5s ease-out 1s;
}

.slide-fade-leave-active {
  transition: all 1.8s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(100px);
  opacity: 0;
}
</style>
