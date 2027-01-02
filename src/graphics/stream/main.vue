<script setup lang="ts">
import { useHead } from '@unhead/vue';
import TickDisplay from './tick-display/tick-display.vue';
import InfoDisplay from './info-display/info-display.vue';
import MusicPlayer from './music-player/music-player.vue';
import CarolinaDisplay from './carolina/carolina-display.vue';
import { useAssetReplicant, type Asset } from 'nodecg-vue-composable';
import RosterSlideshow from './roster-slideshow/roster-slideshow.vue';
import type { Ref } from 'vue';
import PowerjamWidget from './carolina/powerjam-widget.vue';

const bgAssets = nodecg.Replicant('assets:display-bg');
const titleFontAssets = nodecg.Replicant('assets:display-font-title');
const generalFontAssets = nodecg.Replicant('assets:display-font-general');
const themeCustomCssAssets: Ref<Asset[]> = useAssetReplicant('display-custom-css', 'nodecg-derby-marmots');


useHead({ title: 'stream' }); // set the title of this page

bgAssets.on('change', (newValue: Asset[]) => {
  if (!newValue[0])
    return;
  const style = document.createElement("style");
  document.head.appendChild(style);
  style.sheet!.insertRule(`body { background: url('${newValue[0].url}') center/cover no-repeat; }`, 0);
});
titleFontAssets.on('change', (newValue: Asset[]) => {
  document.fonts.add(new FontFace("title", `url('${newValue[0]?.url}')`, {}));
});
generalFontAssets.on('change', (newValue: Asset[]) => {
  document.fonts.add(new FontFace("general", `url('${newValue[0]?.url}')`, {}));
});
</script>

<template>
  <div id="stream-main">
    <link
      v-for="css in themeCustomCssAssets"
      :key="css.name"
      rel="stylesheet"
      :href="css.url"
    >
    <div
      id="roster-slideshow"
      style="position: absolute; top: 0px; left: 0px; height: 100vh; width: 100vw"
    >
      <RosterSlideshow />
    </div>
    <div
      id="carolina"
      style="position: absolute; top: 0px; left: 0px; height: 100vh; width: 100vw"
    >
      <CarolinaDisplay />
    </div>
    <div
      id="full"
      style="position: absolute; top: 5vh; left: 5vw; height: 90vh; width: 90vw"
    >
      <InfoDisplay />
    </div>
    <div
      id="tick"
      style="position: absolute; bottom: 0px; right: 0px; height: 20vh; width: 30vw"
    >
      <TickDisplay />
    </div>
    <div
      id="powerjam-widget-root"
      style="position: absolute; bottom: 0px; left: 0px; height: 7vh; width: 30vw"
    >
      <PowerjamWidget />
    </div>
    <MusicPlayer />
  </div>
</template>

<style>
body {
    padding: 0px;
    margin: 0px;
    text-shadow: 0.05em 0.05em black, -0.05em -0.05em black;
    background-color: black;
    color: white;
    font-family: 'general';
    font-size: 175%;
    height: 100vh;
}
h1,h2,h3,h4,h5,.title {
    font-family: 'title';
    font-weight: bold;
}
#stream-main {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
}
.pretty-img {
    border-radius: 10px;
}
</style>
