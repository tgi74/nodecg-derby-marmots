<script setup lang="ts">
import { derbyDisplayReplicant } from '../../../browser_shared/replicants';
</script>

<template>
  <div v-if="derbyDisplayReplicant?.data?.speakers">
    <h3>Speakers</h3>
    <p id="speakers">
      {{ derbyDisplayReplicant?.data?.speakers }}
    </p>
  </div>
</template>

<style>
#speakers {
    margin-left: 20px;
}
</style>
