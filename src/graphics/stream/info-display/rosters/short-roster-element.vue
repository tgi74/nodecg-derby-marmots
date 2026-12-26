<script setup lang="ts">
import { type PropType } from 'vue';
import type { ArrayElement, TournamentConfigReplicant } from '../../../../types/schemas';

defineProps({
  player: {
    type: Object as PropType<ArrayElement<ArrayElement<TournamentConfigReplicant['teams']>['players']>>,
    required: true
  }
})
</script>

<template>
  <div id="roster">
    <b id="roster-name">{{ player.derbyName }}</b> <span
      v-if="player.number"
    > #{{ player.number }}</span>
  </div>
</template>

<style scoped>
#roster {
    min-width: 33%;
    max-width: 33%;
    padding: 0px;
    margin: 0px;
    text-wrap: wrap;
    overflow-wrap: break-word;
    text-align: center;
}
#roster-name {
    font-size: 150%;
}
#roster-number {
    font-size: 150%;
    color: white;
    text-shadow: 0.05em 0.05em blue, -0.05em -0.05em black;
}
</style>
