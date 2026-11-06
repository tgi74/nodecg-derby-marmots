<script setup lang="ts">
import { type PropType, type Ref } from 'vue';
import RosterElement from './roster-element.vue';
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
    <div id="player-container">
      <RosterElement
        v-for="player in team.players"
        :key="player.number"
        :team="team"
        :player="player"
      />
    </div>
  </div>
</template>

<style scoped>
#team-header {
    display: inline-block;
    padding-bottom: 10vh;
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
}
#player-container>* {
    flex: 1;
}
</style>
