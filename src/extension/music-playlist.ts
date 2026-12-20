import { nodecg } from "./util/nodecg.js";
import { ref, type Ref } from 'vue';
import { musicReplicant } from './util/replicants.js';

const index: Ref<number> = ref(0);
let next_debounce = 0;

const musicAssets = nodecg.Replicant<{name: string, url: string}[]>('assets:music', 'nodecg-derby-marmots');

function next(newIndex: number | undefined = undefined) {
  if (Math.abs(next_debounce - new Date().getTime()) < 3000) {
    nodecg.log.warn('Debounced NEXT_MUSIC!');
    return;
  }
  next_debounce = new Date().getTime();

  if (!musicAssets.value)
    return;
  if (newIndex !== undefined)
    index.value = newIndex % musicAssets.value.length;
  else
    index.value = (index.value + 1) % musicAssets.value.length;

  musicReplicant.value.progress = 0;
  musicReplicant.value.title = musicAssets.value[index.value].name;
  musicReplicant.value.url = musicAssets.value[index.value].url;
  nodecg.log.info("NEXT MUSIC ('" + musicReplicant.value.title + "')");
}

nodecg.listenFor('music-next', async (index: number | undefined, ack) => {
  nodecg.log.info(`music-next: ${index}`);
  next(index);
  if (ack && !ack.handled) {
      ack(null, index);
  }
})

nodecg.listenFor('music-progress', async (progress: number, ack) => {
  nodecg.log.debug(`music-progress: ${progress}`);
  if (!musicReplicant.value.progress || musicReplicant.value.progress < progress) {
    musicReplicant.value.progress = progress ?? 0;
  }

  if (ack && !ack.handled) {
    ack(null, musicReplicant.value.progress);
  }
})
