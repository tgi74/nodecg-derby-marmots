<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { tournamentConfigReplicant } from '../../browser_shared/replicants';
import { QInput, QBtn } from 'quasar';
import { ref } from 'vue';

useHead({ title: 'tournament config' }); // set the title of this page

const teams_json = ref('');
function load_teams() {
  teams_json.value = JSON.stringify(tournamentConfigReplicant?.data?.teams, null, 2);
}
function save_teams() {
  tournamentConfigReplicant!.data!.teams = JSON.parse(teams_json.value);
  tournamentConfigReplicant!.save()
}

const matches_json = ref('');
function load_matches() {
  matches_json.value = JSON.stringify(tournamentConfigReplicant?.data?.matches, null, 2);
}
function save_matches() {
  tournamentConfigReplicant!.data!.matches = JSON.parse(matches_json.value);
  tournamentConfigReplicant!.save()
}
setTimeout(load_teams, 100);
setTimeout(load_matches, 100);

const converter_text = ref('');
function convert_csv_to_json() {
  const lines = converter_text.value.split('\n');
  const headers = Object.fromEntries(lines[0]!.split('\t').map((v, i) => [v.toLowerCase(), i]))
  const players = [];
  for (const line of lines.slice(1)) {
    const args = line.split('\t');
    if (args.length == 0 || args[0]?.trim() == '')
      continue;
    players.push({
      derbyName: args[headers["derbyname"] ?? 0]?.trim(),
      number: args[headers["numéro"] ?? 1]?.trim(),
      pronouns: args[headers["pronoms"] ?? 2]?.trim()
    });
  }
  converter_text.value = JSON.stringify(players, null, 2);
}
</script>

<template>
  <div>
    Config de tournoi
    <br><br>
    <QInput
      v-model="teams_json"
      type="textarea"
      filled
    />
    <QBtn
      label="Load teams"
      @click="load_teams"
    />
    <QBtn
      label="Save teams"
      @click="save_teams"
    />
    <hr>
    <QInput
      v-model="matches_json"
      type="textarea"
      filled
    />
    <QBtn
      label="Load matches"
      @click="load_matches"
    />
    <QBtn
      label="Save matches"
      @click="save_matches"
    />
    <hr>
    <QInput
      v-model="converter_text"
      type="textarea"
      filled
    />
    <QBtn
      label="Convert CSV -> JSON"
      @click="convert_csv_to_json"
    />
  </div>
</template>
