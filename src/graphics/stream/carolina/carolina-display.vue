<script setup lang="ts">
import { ref } from 'vue';
import { derbyDisplayReplicant } from '../../../browser_shared/replicants';
import { useInterval } from 'quasar';

const { registerInterval } = useInterval();

const carolinaAddress = nodecg.bundleConfig.carolinaAddress;
const isLoading = ref(true);

function tick() {
  // This is absolutely not the best
  // soft-watch visibility to re-enable loading for the next toggle
  if (!derbyDisplayReplicant?.data?.carolinaOverlayVisible)
    isLoading.value = true;
}
registerInterval(tick, 1000);

function loaded() {
  isLoading.value = false;
}
</script>

<template>
  <div id="carolina-display">
    <iframe
      v-if="derbyDisplayReplicant?.data?.carolinaOverlayVisible"
      id="carolina-display-iframe"
      :src="`${carolinaAddress}/views/overlay/`"
      frameborder="0"
      :style="isLoading ? 'display: none' : ''"
      @load="loaded"
    />
    <div
      v-else
      @load="() => isLoading = true"
    />
  </div>
</template>

<style>
#carolina-display {
    width: 100%;
    height: 100%;
}
#carolina-display>* {
    position: absolute;
    top: 15vh;
    left: 15vw;
    width: 70vw;
    height: 70vh;
    transform: scale(1.4);
}
</style>
