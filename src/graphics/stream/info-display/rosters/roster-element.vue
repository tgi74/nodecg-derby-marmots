<script setup lang="ts">
import { useAssetReplicant, type Asset } from 'nodecg-vue-composable';
import { type PropType, type Ref } from 'vue';
import type { ArrayElement, TournamentConfigReplicant } from '../../../../types/schemas';

const props = defineProps({
  team: {
    type: Object as PropType<ArrayElement<TournamentConfigReplicant['teams']>>,
    required: true
  },
  player: {
    type: Object as PropType<ArrayElement<ArrayElement<TournamentConfigReplicant['teams']>['players']>>,
    required: true
  }
})

const assets: Ref<Asset[]> = useAssetReplicant('roster', 'nodecg-derby-marmots');

function img() {
  return assets.value.find((a) => a.name == `${props.team.assetId}-${props.player.number ?? props.player.derbyName}`)?.url
    ?? assets.value.find((a) => a.name == `${props.team.assetId}-default`)?.url
    ?? assets.value.find((a) => a.name == `-default`)?.url;
}
</script>

<template>
  <div id="roster">
    <link
      rel="preload"
      as="image"
      :href="img()"
    >
    <div
      id="roster-image"
      :style="`background: center/cover no-repeat url('${img()}')`"
    >
      <span id="roster-number">{{ player.number }}</span>
    </div>
    <b
      id="roster-name"
      :class="player.derbyName.split(' ').findIndex(s => s.length >= 10 && s.length <= 12) != -1 ? 'fit-name' : ''"
    >{{ player.derbyName }}</b>
    <br>
    <span id="pronouns">{{ player.pronouns }}</span>
  </div>
</template>

<style scoped>
#roster {
    min-width: 150px;
    max-width: 150px;
    height: 300px;
    padding-left: 0.5vw;
    padding-right: 0.5vw;
    text-wrap: balance;
    overflow-wrap: anywhere;
}
#roster-image {
    padding: 5px;
    height: 190px;
    position: relative;
}
#roster-number {
    font-size: 150%;
    color: white;
    /*mix-blend-mode: difference;*/
    /*filter: drop-shadow(0.05em 0.05em blue) drop-shadow(-0.05em -0.05em black);*/
    text-shadow: 0.05em 0.05em blue, -0.05em -0.05em black;
    position: absolute;
    bottom: 0px;
}
#roster-name {
    font-size: 100%;
}
/* If a word in roster-name is too long to fit, shrink a little */
.fit-name {
    letter-spacing: -2px;
}
#pronouns {
    font-size: 80%;
}
</style>
