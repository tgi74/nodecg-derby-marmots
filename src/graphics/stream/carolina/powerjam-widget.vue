<script setup lang="ts">
import { carolinaReplicant, derbyDisplayReplicant } from '../../../browser_shared/replicants';

</script>

<template>
  <div
    v-if="carolinaReplicant?.data?.isConnected && derbyDisplayReplicant?.data?.carolinaPowerjamVisible"
    id="powerjam"
  >
    <transition name="slide-fade-left">
      <div v-if="(carolinaReplicant.data.team1JammerInBox && !carolinaReplicant.data.team2JammerInBox) || (!carolinaReplicant.data.team1JammerInBox && carolinaReplicant.data.team2JammerInBox)">
        <span id="in-powerjam-text">
          ✨ POWERJAM
        </span>
      </div>
    </transition>
  </div>
</template>

<style>
.slide-fade-left-enter-active {
  transition: all 0.5s ease-out 1s;
}

.slide-fade-left-leave-active {
  transition: all 1.8s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-left-enter-from,
.slide-fade-left-leave-to {
  transform: translateX(-100px);
  opacity: 0;
}
#powerjam {
    margin-left: 5vw;
    margin-right: 5vw;
    opacity: 80%;
}
#in-powerjam-text {
    font-size: 150%;
    overflow: visible;
    border-radius: 50px;
    padding: 5px;
    background: linear-gradient(
        to right,
        rgba(0, 0, 0, 0.0),
        rgba(0, 0, 0, 0.7)
    );
}
</style>
