<script setup lang="ts">
import type { PropType } from 'vue';
import type { ArrayElement, TournamentConfigReplicant } from '../../../types/schemas';

defineProps({
  title: {
    type: String,
    required: true
  },
  match: {
    type: Object as PropType<ArrayElement<TournamentConfigReplicant['matches']>>,
    required: true
  }
})
</script>

<template>
  <div>
    <h3>{{ title }}</h3>
    <p id="match">
      <b>{{ match.highSeed }}</b> VS
      <b>{{ match.lowSeed }}</b>
      <br>
      <small v-if="match.at">{{ new Date(match.at).toLocaleString('fr-FR') }} </small>
    </p>
  </div>
</template>

<style>
#match {
    margin-left: 20px;
}
</style>
