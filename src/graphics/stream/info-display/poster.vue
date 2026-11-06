<script setup lang="ts">
import { useAssetReplicant, type Asset } from 'nodecg-vue-composable';
import { type Ref } from 'vue';
import { tournamentConfigReplicant } from '../../../browser_shared/replicants';

const rosterAssets: Ref<Asset[]> = useAssetReplicant('roster', 'nodecg-derby-marmots');
const posterAssets: Ref<Asset[]> = useAssetReplicant('poster', 'nodecg-derby-marmots');

function get_half(rosterAssets: Asset[], start: boolean) {
  const names = tournamentConfigReplicant?.data?.teams.flatMap(t => t.assetId);
  const roster_logos = rosterAssets.filter((a) => names?.includes(a.name)).flatMap((a) => a.url)
  if (start)
    return roster_logos.slice(0, roster_logos.length / 2)
  else
    return roster_logos.slice(roster_logos.length / 2, roster_logos.length)
}
</script>

<template>
  <div
    id="poster-container"
  >
    <div style="flex: 1; display: flex; flex-direction: column">
      <div style="flex: 1" />
      <div
        v-for="logo in get_half(rosterAssets, true)"
        :key="logo"
        style="flex: 1"
      >
        <img
          :src="logo"
          class="roster-logo pretty-img"
        >
      </div>
      <div style="flex: 1" />
    </div>
    <div
      v-if="posterAssets[0]"
      style="flex: 1"
    >
      <div
        id="poster-backdrop"
        :style="`background: url('${posterAssets[0].url}')`"
      />
      <img
        id="poster-img"
        class="pretty-img"
        :src="posterAssets[0].url"
      >
    </div>
    <div style="flex: 1; display: flex; flex-direction: column">
      <div style="flex: 1" />
      <div
        v-for="logo in get_half(rosterAssets, false)"
        :key="logo"
        style="flex: 1"
      >
        <img
          :src="logo"
          class="roster-logo pretty-img"
        >
      </div>
      <div style="flex: 1" />
    </div>
  </div>
</template>

<style>
#poster-container {
    display: flex;
    height: 100%;
    text-align: center;
}
.roster-logo {
    height: 10vh;
}
#poster-img {
    height: 100%;
}
#poster-backdrop {
    z-index: -2;
    position: absolute;
    top: -10vh;
    left: 20vw;
    height: 150%;
    filter: blur(100px);
    min-width: 50vw;
}
</style>
