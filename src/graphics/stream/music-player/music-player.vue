<script setup lang="ts">
import { musicReplicant } from '../../../browser_shared/replicants';
import { useInterval } from 'quasar';

const { registerInterval } = useInterval()

function getAudio() {
  const element = document.getElementById('audio');
  const audio = (element as HTMLAudioElement);
  return audio;
}

function next() {
  nodecg.sendMessage('music-next');
}

function tick() {
  const audio = getAudio();
  if (!audio)
    return;

  if (musicReplicant?.data?.playing) {
    audio.volume = Math.min(audio.volume * 1.2, 1);
    audio.play();
  } else {
    audio.volume = Math.max(audio.volume * 0.8, 0.1);
    if (audio.volume <= 0.1)
      audio.pause();
  }
  updateProgress();
}

let lastTrip = 0;

function updateProgress() {
  const audio = getAudio();
  if (!audio)
    return;
  if (Math.abs(lastTrip - audio.currentTime) < 1)
    return;
  lastTrip = audio.currentTime;
  nodecg.sendMessage('music-progress', audio.currentTime/audio.duration, syncTime);
}

function syncTime(error: Error | undefined, result: number) {
  if (error)
    return;
  const audio = getAudio();
  if (!audio)
    return;
  if (Math.abs(audio.currentTime / audio.duration - result) > 0.05) {
    const newTime = result * audio.duration;
    console.log(`MUSIC: update time, from ${audio.currentTime} to ${newTime}`);
    audio.currentTime = newTime;
  }
}

registerInterval(tick, 100);
</script>

<template>
  <audio
    v-if="musicReplicant?.data"
    id="audio"
    :src="musicReplicant.data.url"
    @ended="next"
  />
</template>

<style>
</style>
