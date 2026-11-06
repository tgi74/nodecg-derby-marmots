<script setup lang="ts">
import { computed } from 'vue';
import RosterSinglePlayer from './roster-single-player.vue';
import { tournamentConfigReplicant, derbyDisplayReplicant } from '../../../browser_shared/replicants';

const team = computed(() => tournamentConfigReplicant?.data?.teams.find(t => t.name === derbyDisplayReplicant?.data?.rosterSlideshowTeam));
console.log(team);
</script>

<template>
  <div
    v-if="tournamentConfigReplicant?.data && team"
    id="roster-slideshow-container"
  >
    <transition name="slide-fade">
      <div
        v-if="derbyDisplayReplicant?.data?.rosterSlideshowDerbyNumber"
        id="roster-slideshow-gradient"
      />
    </transition>
    <div
      v-for="player in team.players"
      id="roster-slideshow-player"
      :key="player.number"
      style="height: 100%"
    >
      <transition name="slide-fade">
        <RosterSinglePlayer
          v-if="derbyDisplayReplicant?.data?.rosterSlideshowDerbyNumber === player.number"
          :team="team"
          :player="player"
        />
      </transition>
    </div>
  </div>
</template>

<style scoped>
#roster-slideshow-gradient {
    position: absolute;
    top: -100vh;
    left: -50vw;
    width: 100vw;
    height: 300vh;
    background: linear-gradient(
            to right,
              rgba(0, 0, 0, 0.0),
              rgba(0, 0, 0, 0.7),
              rgba(0, 0, 0, 0.0)
            );
}
#roster-slideshow-player {
    z-index: 1000;
    position: absolute;
    top: 5vh;
    left: 5vw;
    width: 90%;
    height: 90%;
}

.slide-fade-enter-active {
  transition: all 0.5s ease-out 1s;
}

.slide-fade-leave-active {
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
}
</style>
