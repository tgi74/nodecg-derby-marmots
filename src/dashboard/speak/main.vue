<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { derbyDisplayReplicant, tournamentConfigReplicant } from '../../browser_shared/replicants';
import { QBtn } from 'quasar';

useHead({ title: 'speak' }); // set the title of this page

function save() {
  derbyDisplayReplicant?.save();
}
</script>

<template>
  <div v-if="derbyDisplayReplicant?.data && tournamentConfigReplicant?.data">
    Roster slideshow
    <br><br>
    <div
      v-for="team in tournamentConfigReplicant.data.teams"
      :key="team.name"
    >
      <QBtn
        :label="team.name"
        :disabled="team.name === derbyDisplayReplicant.data.rosterSlideshowTeam"
        color="blue"
        @click="() => { derbyDisplayReplicant!.data!.rosterSlideshowTeam = team.name; save() }"
      />
    </div>
    <QBtn
      label="PASSER AU JEU"
      :color="derbyDisplayReplicant!.data!.rosterSlideshowDerbyName ? 'orange' : 'red'"
      @click="() => { derbyDisplayReplicant!.data!.rosterSlideshowTeam = undefined; save() }"
    />
    <br><br>
    <div
      v-for="pl in tournamentConfigReplicant.data.teams.find(t => t.name === (derbyDisplayReplicant?.data?.rosterSlideshowTeam || ''))?.players"
      :key="pl.derbyName"
    >
      <QBtn
        :label="`${pl.number ?? ''} ${pl.derbyName}`"
        color="grey"
        :disabled="pl.derbyName === derbyDisplayReplicant.data.rosterSlideshowDerbyName"
        @click="() => { derbyDisplayReplicant!.data!.rosterSlideshowDerbyName = pl.derbyName; save() }"
      />
      <br>
    </div>
    <QBtn
      label="Terminer"
      color="orange"
      :disabled="!derbyDisplayReplicant.data.rosterSlideshowDerbyName"
      @click="() => { derbyDisplayReplicant!.data!.rosterSlideshowDerbyName = undefined; save() }"
    />
    <br><hr><br>
    <QInput
      v-if="derbyDisplayReplicant?.data"
      v-model="derbyDisplayReplicant.data.speakers"
      label="Speakers"
      type="textarea"
    />
    <QBtn
      label="Sauvegarder"
      @click="save"
    />
  </div>
</template>
