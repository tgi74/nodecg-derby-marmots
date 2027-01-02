<script setup lang="ts">
import { type PropType, type Ref } from 'vue';
import RosterElement from './roster-element.vue';
import ShortRosterElement from './short-roster-element.vue';
import { useAssetReplicant, type Asset } from 'nodecg-vue-composable';
import type { ArrayElement, TournamentConfigReplicant } from '../../../../types/schemas';

const props = defineProps({
  team: {
    type: Object as PropType<ArrayElement<TournamentConfigReplicant['teams']>>,
    required: true
  }
})

const assets: Ref<Asset[]> = useAssetReplicant('roster', 'nodecg-derby-marmots');
</script>

<template>
  <div style="height: 100%">
    <div id="team-header">
      <b class="title">
        {{ team.name }}
      </b>
      <img
        class="pretty-img"
        :src="assets.find((a) => a.name == props.team.assetId)?.url"
      >
    </div>
    <div
      v-if="team.displayStyle == 'short'"
      id="player-container"
    >
      <ShortRosterElement
        v-for="player, i in team.players"
        :key="player.derbyName"
        :player="player"
        :style="`--i: ${i}`"
      />
    </div>
    <div
      v-else
      id="player-container"
    >
      <RosterElement
        v-for="player, i in team.players"
        :key="player.derbyName"
        :team="team"
        :player="player"
        :style="`--i: ${i}`"
      />
    </div>
  </div>
</template>

<style scoped>
#team-header {
    display: inline-block;
    height: 15vh;
    text-align: center;
    width: 100%;
    font-size: 300%;
}
#team-header>* {
    padding-left: 5vw;
    height: 10vh;
    vertical-align: center;
}
#player-container {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    align-items: center;
    justify-content: center;
}
#player-container>* {
    flex: 1;
    transform: translateX(30%);
    opacity: 0;
    animation: slide-in 0.5s ease-out forwards;
    animation-delay: calc(var(--i) * 100ms + 1000ms);
}

@keyframes slide-in {
    to { transform: translateX(0%); opacity: 1 }
}
</style>
