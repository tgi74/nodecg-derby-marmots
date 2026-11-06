<script setup lang="ts">
import { musicReplicant } from '../../../browser_shared/replicants';
import { useInterval } from 'quasar';

const { registerInterval } = useInterval()

function play() {
  const element = document.getElementById('audio');
  const audio = (element as HTMLAudioElement);
  if (audio) {
    audio.play();
  } else {
    console.log("AAAAAAAH audio is not set!");
    console.log(element);
    console.log(audio);
  }
}

function next() {
  nodecg.sendMessage('music-next');
  setTimeout(play, 100);
}
function updateProgress() {
  const element = document.getElementById('audio');
  const audio = (element as HTMLAudioElement);
  if (!audio)
    return;
  nodecg.sendMessage('music-progress', audio.currentTime/audio.duration, syncTime);
}

function syncTime(error: Error | undefined, result: number) {
  if (error)
    return;
  const element = document.getElementById('audio');
  const audio = (element as HTMLAudioElement);
  if (!audio)
    return;
  if (Math.abs(audio.currentTime / audio.duration - result) > 0.05) {
    const newTime = result * audio.duration;
    console.log(`MUSIC: update time, from ${audio.currentTime} to ${newTime}`);
    audio.currentTime = newTime;
  }
}

registerInterval(updateProgress, 1000);
setTimeout(play, 100);
</script>

<template>
  <audio
    v-if="musicReplicant?.data?.playing"
    id="audio"
    :src="musicReplicant.data.url"
    autoplay
    @ended="next"
  />
</template>

<style>
</style>
