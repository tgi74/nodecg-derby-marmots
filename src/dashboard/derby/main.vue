<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { streamReplicant, carolinaReplicant, musicReplicant, derbyDisplayReplicant } from '../../browser_shared/replicants';
import { QCheckbox } from 'quasar';

useHead({ title: 'derby' }); // set the title of this page

function setCarolinaPanel(panel: string) {
  nodecg.sendMessage('carolina-setInteractivePanel', panel);
}
function musicNext() {
  nodecg.sendMessage('music-next');
}
// Speak, Ambient
function setMute(input: string, mute: boolean) {
  nodecg.sendMessage(`obs-set${input}Muted`, mute);
}
function setRecording(recording: boolean) {
  nodecg.sendMessage('obs-setRecording', recording);
}
function setRecordPaused(paused: boolean) {
  nodecg.sendMessage('obs-setRecordPaused', paused);
}

function updateAutomations(sceneName: string) {
  const previousSceneName = streamReplicant?.data?.scene;
  if (sceneName.startsWith('JEU') && derbyDisplayReplicant?.data && musicReplicant?.data && !previousSceneName?.startsWith('JEU')) {
    derbyDisplayReplicant.data.infoVisible = false;
    derbyDisplayReplicant.data.bannerVisible = false;
    derbyDisplayReplicant.data.carolinaOverlayVisible = true;
    derbyDisplayReplicant.data.carolinaPowerjamVisible = true;
    derbyDisplayReplicant.data.carolinaStatsVisible = false;
    musicReplicant.data.playing = false;
    setMute('Speak', false);
    setMute('Ambient', false);
    setCarolinaPanel('');
    save();
  }
  if (sceneName == 'Attente' && derbyDisplayReplicant?.data && musicReplicant?.data) {
    derbyDisplayReplicant.data.infoVisible = true;
    derbyDisplayReplicant.data.bannerVisible = true;
    derbyDisplayReplicant.data.carolinaOverlayVisible = false;
    derbyDisplayReplicant.data.carolinaPowerjamVisible = false;
    derbyDisplayReplicant.data.carolinaStatsVisible = false;
    musicReplicant.data.playing = true;
    setMute('Speak', true);
    setMute('Ambient', true);
    save();
  }
  if (sceneName == 'Attente Video' && derbyDisplayReplicant?.data) {
    derbyDisplayReplicant.data.infoVisible = false;
    derbyDisplayReplicant.data.bannerVisible = true;
    save();
  }
}
function setScene(sceneName: string) {
  if (derbyDisplayReplicant?.data?.automationsEnabled) {
    updateAutomations(sceneName);
  }
  nodecg.sendMessage('obs-setScene', sceneName);
}
function save() {
  if (derbyDisplayReplicant?.data?.infoVisibleCurrentSection == 'roster')
    derbyDisplayReplicant.data.infoVisibleCurrentSection = 'roster-0';// TODO: HACKY STUFF for panel selection

  derbyDisplayReplicant?.save();
  musicReplicant?.save();
}
</script>

<template>
  <div>
    Table de Contrôle
    <br><br>
    <QBtnGroup>
      <QBtn
        v-if="streamReplicant?.data"
        :color="streamReplicant.data.recording ? 'green' : 'red'"
        :label="streamReplicant.data.recording ? '🎥 Enregistrement en cours' : '🎥 N\'enregistre pas'"
        @click="() => { setRecording(!streamReplicant!.data!.recording); }"
      />
      <QBtn
        v-if="streamReplicant?.data && streamReplicant.data.recording"
        :color="streamReplicant.data.recordPaused ? 'red' : 'orange'"
        :label="streamReplicant.data.recordPaused ? '⏸️ En pause' : '▶️ Pas en pause'"
        @click="() => { setRecordPaused(!streamReplicant!.data!.recordPaused); }"
      />
    </QBtnGroup>
    <br><br>
    <QCheckbox
      v-if="derbyDisplayReplicant?.data"
      v-model:model-value="derbyDisplayReplicant.data.automationsEnabled"
      label="auto."
      color="grey"
      @update:model-value="save"
    />
    <br>
    <QBtnGroup>
      <QBtn
        color="red-10"
        label="JEU CAM1"
        :disable="streamReplicant?.data?.scene == 'JEU CAM1'"
        @click="() => setScene('JEU CAM1')"
      />
      <QBtn
        color="red"
        label="JEU CAM2"
        :disable="streamReplicant?.data?.scene == 'JEU CAM2'"
        @click="() => setScene('JEU CAM2')"
      />
      <QBtn
        color="primary"
        label="Attente"
        :disable="streamReplicant?.data?.scene == 'Attente'"
        @click="() => setScene('Attente')"
      />
      <QBtn
        color="secondary"
        label="Attente Video"
        :disable="streamReplicant?.data?.scene == 'Attente Video'"
        @click="() => setScene('Attente Video')"
      />
    </QBtnGroup>
    <br><br>
    <QCheckbox
      v-if="musicReplicant?.data"
      v-model:model-value="musicReplicant.data.playing"
      label="Jouer la musique"
      color="red-10"
      @update:model-value="save"
    />
    <br>
    <QBtn
      color="grey"
      label="next"
      @click="musicNext"
    /> {{ musicReplicant?.data?.title }} ({{ Math.floor((musicReplicant?.data?.progress || 0)*100) }}%)
    <br><br>
    <QBtnGroup>
      <QBtn
        v-if="musicReplicant?.data"
        :color="musicReplicant.data.playing ? 'green' : 'red'"
        label="🎶 Musique"
        @click="() => { musicReplicant!.data!.playing = !musicReplicant!.data!.playing; save() }"
      />
      <QBtn
        :color="!streamReplicant?.data?.isSpeakMuted ? 'green' : 'red'"
        label="📣 Speak"
        @click="() => setMute('Speak', !streamReplicant?.data?.isSpeakMuted)"
      />
      <QBtn
        :color="!streamReplicant?.data?.isAmbientMuted ? 'green' : 'red'"
        label="🔈 Son gymnase"
        @click="() => setMute('Ambient', !streamReplicant?.data?.isAmbientMuted)"
      />
    </QBtnGroup>
    <br><hr>
    <QCheckbox
      v-if="derbyDisplayReplicant?.data"
      v-model:model-value="derbyDisplayReplicant.data.carolinaOverlayVisible"
      label="Afficher Overlay Carolina"
      @update:model-value="save"
    />
    <br>
    <QCheckbox
      v-if="derbyDisplayReplicant?.data"
      v-model:model-value="derbyDisplayReplicant.data.carolinaPowerjamVisible"
      label="Afficher Powerjams"
      @update:model-value="save"
    />
    <br>
    <QCheckbox
      v-if="carolinaReplicant?.data"
      :model-value="carolinaReplicant.data.panel == 'PPJBox'"
      label="Afficher Stats Carolina complètes"
      color="red-10"
      @update:model-value="(v) => setCarolinaPanel(v ? 'PPJBox' : '')"
    />
    <br>
    <QCheckbox
      v-if="derbyDisplayReplicant?.data"
      :model-value="!!derbyDisplayReplicant.data.rosterSlideshowTeam"
      label="Afficher Roster slideshow"
      color="red-10"
      @update:model-value="() => { derbyDisplayReplicant!.data!.rosterSlideshowTeam = undefined; save() }"
    />
    <br><hr>
    <QCheckbox
      v-if="derbyDisplayReplicant?.data"
      v-model="derbyDisplayReplicant.data.infoVisible"
      label="Afficher les infos complètes"
      color="red-10"
      @update:model-value="save"
    />
    <QOptionGroup
      v-if="derbyDisplayReplicant?.data"
      v-model="derbyDisplayReplicant.data.infoVisibleSections"
      :options="[{
        label: 'Poster',
        value: 'poster'
      },{
        label: 'Rosters',
        value: 'roster'
      },{
        label: 'Time-To-Derby',
        value: 'time-to-derby'
      }]"
      color="primary"
      type="toggle"
      @update:model-value="save"
    />
    <div style="margin-left: 20px">
      <QOptionGroup
        v-if="derbyDisplayReplicant?.data"
        v-model="derbyDisplayReplicant.data.infoVisibleCurrentSection"
        :options="derbyDisplayReplicant.data.infoVisibleSections?.map(s => ({ label: s, value: s }))"
        @update:model-value="save"
      />
    </div>
    <br><hr>
    <QCheckbox
      v-if="derbyDisplayReplicant?.data"
      v-model="derbyDisplayReplicant.data.bannerVisible"
      label="Afficher la bannière"
      color="primary"
      @update:model-value="save"
    />
    <QOptionGroup
      v-if="derbyDisplayReplicant?.data"
      v-model="derbyDisplayReplicant.data.bannerVisibleSections"
      :options="[{
        label: 'Speakers',
        value: 'speakers'
      },{
        label: 'Match actuel',
        value: 'current-match'
      },{
        label: 'Prochain match',
        value: 'next-match'
      },{
        label: 'Sponsors',
        value: 'sponsors'
      },{
        label: 'Titre musique',
        value: 'music-now-playing'
      }]"
      color="primary"
      type="toggle"
      @update:model-value="save"
    />
    <div style="margin-left: 20px">
      <QOptionGroup
        v-if="derbyDisplayReplicant?.data"
        v-model="derbyDisplayReplicant.data.bannerVisibleCurrentSection"
        :options="derbyDisplayReplicant.data.bannerVisibleSections?.map(s => ({ label: s, value: s }))"
        @update:model-value="save"
      />
    </div>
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
