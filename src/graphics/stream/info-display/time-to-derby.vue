<script setup lang="ts">
const carolinaAddress = nodecg.bundleConfig.carolinaAddress;
</script>

<template>
  <div
    id="carolina-ttd"
  >
    <iframe
      id="carolina-ttd-iframe"
      :src="`${carolinaAddress}/views/standard/?theme=null`"
      frameborder="0"
      allowtransparency="true"
    />
  </div>
</template>

<style>
#carolina-ttd {
    width: 100%;
    height: 100%;
}
#carolina-ttd>* {
    width: 100%;
    height: 100%;
    border-radius: 10px;
}
/* Carolina override */
/*.box_black {
    background: rgba(0, 0, 0, 0) !important;
}*/
</style>
