<script setup lang="ts">
import { useAssetReplicant, type Asset } from 'nodecg-vue-composable';
import type { Ref } from 'vue';

const iconAssets: Ref<Asset[]> = useAssetReplicant('icon', 'nodecg-derby-marmots');
</script>

<template>
  <div>
    <h3>Double Triple-Header 🛼</h3>
    <p id="sponsors">
      Retrouvez nous sur <object
        v-for="asset in iconAssets"
        :key="asset.url"
        class="icon"
        :data="asset.url"
      /><br>
      <b>liens.cannibal-marmots.fr</b>
    </p>
  </div>
</template>

<style>
#sponsors {
    margin-left: 20px;
}
.icon {
    height: 1em;
    filter: drop-shadow(1px 1px white);
}
</style>
