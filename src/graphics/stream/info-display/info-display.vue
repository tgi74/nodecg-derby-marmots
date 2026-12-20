<script setup lang="ts">
import RosterTeam from './rosters/roster-team.vue';
import Poster from './poster.vue';
import { tournamentConfigReplicant, derbyDisplayReplicant } from '../../../browser_shared/replicants';
import TimeToDerby from './time-to-derby.vue';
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
          v-show="derbyDisplayReplicant.data.infoVisibleCurrentSection == `roster-${i}`"
          :team="team"
        />
      </transition>
    </div>
    <transition name="slide-fade">
      <Poster v-show="derbyDisplayReplicant.data.infoVisibleCurrentSection == 'poster'" />
    </transition>
    <transition name="slide-fade">
      <TimeToDerby v-show="derbyDisplayReplicant.data.infoVisibleCurrentSection == 'time-to-derby'" />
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
