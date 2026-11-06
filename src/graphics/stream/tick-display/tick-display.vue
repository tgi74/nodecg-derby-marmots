<script setup lang="ts">
import { computed, ref, type Ref } from 'vue';
import { useInterval } from 'quasar';
import TickSponsors from './tick-sponsors.vue';
import TickSpeaker from './tick-speaker.vue';
import TickMatch from './tick-match.vue';
import TickMusicNowPlaying from './tick-music-now-playing.vue';
import { tournamentConfigReplicant, derbyDisplayReplicant } from '../../../browser_shared/replicants';
import { useAssetReplicant, type Asset } from 'nodecg-vue-composable';

const { registerInterval } = useInterval()

const tickBgAssets: Ref<Asset[]> = useAssetReplicant('display-tick-background', 'nodecg-derby-marmots');
const bg = computed(() => `no-repeat bottom right/100% url('${tickBgAssets.value[0]?.url}')`);

const section: Ref<string | undefined> = ref(undefined);

function get_all_sections() {
  if (!derbyDisplayReplicant?.data)
    return [];
  return derbyDisplayReplicant.data.bannerVisibleSections;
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
registerInterval(tick, 6000);
setTimeout(tick, 100);
</script>

<template>
  <div
    v-if="derbyDisplayReplicant?.data?.bannerVisible"
    id="tick-display-container"
    :class="tickBgAssets.length > 0 ? 'tick-display-container-bg' : 'tick-display-container-no-bg'"
  >
    <transition name="slide-fade">
      <TickSpeaker v-if="section == 'speakers'" />
    </transition>
    <transition name="slide-fade">
      <TickMatch
        v-if="tournamentConfigReplicant?.data"
        v-show="section == 'current-match'"
        title="Match en cours"
        :match="tournamentConfigReplicant.data.matches[tournamentConfigReplicant.data.currentMatch ?? 0]!"
      />
    </transition>
    <transition name="slide-fade">
      <TickMatch
        v-if="tournamentConfigReplicant?.data"
        v-show="section == 'next-match'"
        title="Prochain match"
        :match="tournamentConfigReplicant.data.matches[Math.min(((tournamentConfigReplicant.data.currentMatch ?? 0) + 1), tournamentConfigReplicant.data.matches.length)]!"
      />
    </transition>
    <transition name="slide-fade">
      <TickSponsors
        v-if="tournamentConfigReplicant?.data"
        v-show="section == 'sponsors'"
      />
    </transition>
    <transition name="slide-fade">
      <TickMusicNowPlaying
        v-if="tournamentConfigReplicant?.data"
        v-show="section == 'music-now-playing'"
      />
    </transition>
  </div>
</template>

<style>
#tick-display-container>* {
    position: absolute;
    top: 0px;
    right: 0px;
    width: 100%;
    height: 100%;
}
.tick-display-container-bg>* {
    padding-left: 50%;
    margin-left: -50%;
    padding-top: 50%;
    margin-top: -50%;
    background: v-bind("bg");
}
.tick-display-container-no-bg>* {
    background-color: rgba(0.9, 0.9, 0.9, 0.4);
    padding-top: 20px;
    padding-left: 20px;
    border-top-left-radius: 10px;
}
.slide-fade-enter-active {
  transition: all 0.5s ease-out 1s;
}

.slide-fade-leave-active {
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(100px);
  opacity: 0;
}
</style>
