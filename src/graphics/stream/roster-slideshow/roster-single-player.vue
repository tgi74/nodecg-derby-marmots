<script setup lang="ts">
import { useAssetReplicant, type Asset } from 'nodecg-vue-composable';
import { ref, type PropType, type Ref } from 'vue';
import type { ArrayElement, TournamentConfigReplicant } from '../../../types/schemas';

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
const animation_class: Ref<string> = ref('roster-ann-1');
const text_class: Ref<string> = ref('hide');

function img() {
  return assets.value.find((a) => a.name == `${props.team.assetId}-${props.player.number ?? props.player.derbyName}`)?.url
    ?? assets.value.find((a) => a.name == `${props.team.assetId}-default`)?.url;
    //?? assets.value.find((a) => a.name == `-default`)?.url;
}

setTimeout(() => animation_class.value = 'roster-ann-2', 100);
setTimeout(() => animation_class.value = 'roster-ann-3', 1500);
setTimeout(() => text_class.value = 'show', 1850);
setTimeout(() => animation_class.value = 'roster-ann-4', 2000);

</script>

<template>
  <div
    id="roster"
    :class="animation_class"
  >
    <link
      rel="preload"
      as="image"
      :href="img()"
    >
    <div
      id="roster-image"
      :style="`background: left/contain no-repeat url('${img()}')`"
    />
    <span
      v-if="player.number"
      id="roster-number"
      :class="text_class"
    >#{{ player.number }}</span><br>
    <b
      id="roster-name"
      :class="text_class"
    >{{ player.derbyName }}</b>
    <br>
    <span :class="text_class">{{ player.pronouns }}</span>
  </div>
</template>

<style>
#roster {
    width: 100%;
    /*height: 100%;*/
    text-wrap: wrap;
    overflow-wrap: break-word;
    transition: all 0.5s ease-out 1s;
    /*transition: all 1s;*/
}
#roster-image {
    height: 100%;
    position: relative;
}
#roster-number {
    font-size: 200%;
}
#roster-name {
    font-size: 200%;
}
.roster-ann-1 {
    transform: translateX(100%);
    height: 80%;
    opacity: 0;
}
.roster-ann-2 {
    transform: translateX(0%);
    height: 80%;
    opacity: 1;
}
.roster-ann-3 {
    transform: translateX(0%);
    height: 40%;
}
.roster-ann-4 {
    transform: translateX(0%);
    height: 40%;
    color: white;
}
.hide {
    transition: all 0.5s ease-out 1s;
    opacity: 0;
}
.show {
    transition: all 0.5s ease-out 1s;
    opacity: 1;
}
</style>
