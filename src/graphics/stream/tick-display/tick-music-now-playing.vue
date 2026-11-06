<script setup lang="ts">
import { musicReplicant } from '../../../browser_shared/replicants';
</script>

<template>
  <div v-if="musicReplicant?.data?.title">
    <h3>🎶 Musique 🎶</h3>
    <p id="music-now-playing">
      {{ musicReplicant?.data?.title }}
    </p>
    <div id="progress-container">
      <div
        id="progress"
        :style="`width: ${(musicReplicant.data.progress ?? 0)*100}%`"
      />
    </div>
  </div>
</template>

<style>
#now-playing {
    margin-left: 20px;
}
#progress-container {
    margin-left: 10%;
    width: 80%;
    background-color: grey;
    border-radius: 10px;
}
#progress {
    height: 2vh;
    background-color: royalblue;
    border-radius: 10px;
}
</style>
