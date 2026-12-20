import { OBSWebSocket } from "obs-websocket-js";
import { nodecg } from "./util/nodecg.js";
import { streamReplicant } from './util/replicants.js';

const obs = new OBSWebSocket();
const config = nodecg.bundleConfig;
const enabled = nodecg.bundleConfig.obsAddress && nodecg.bundleConfig.obsToken;

let speakInput: string | undefined = undefined;
let ambientInput: string | undefined = undefined;

async function connectToOBS() {
  if (!enabled)
    return;

  try {
    await obs.connect(config.obsAddress, config.obsToken);
    nodecg.log.info("Connected to OBS Studio!");
  } catch (error) {
    nodecg.log.error("OBS Connection failed:", error);
    // Managed below
    //setTimeout(connectToOBS, 5000);
  }

  setTimeout(reload, 3000);
}

async function reload() {
    const status = await obs.call("GetStreamStatus");
    const scene = await obs.call("GetCurrentProgramScene");

    streamReplicant.value = {
      streaming: status.outputActive,
      scene: scene.currentProgramSceneName,
    };

    const specialInputs = await obs.call("GetSpecialInputs");
    speakInput = specialInputs.desktop1;
    ambientInput = specialInputs.mic1;

    const speakMuted = await obs.call("GetInputMute", { inputName: speakInput });
    const ambientMuted = await obs.call("GetInputMute", { inputName: ambientInput });
    streamReplicant.value.isSpeakMuted = speakMuted.inputMuted;
    streamReplicant.value.isAmbientMuted = ambientMuted.inputMuted;

    const record = await obs.call("GetRecordStatus");
    streamReplicant.value.recording = record.outputActive;
    streamReplicant.value.recordPaused = record.outputPaused;
}

// OBS -> NODECG

obs.on("CurrentProgramSceneChanged", (data) => {
  streamReplicant.value.scene = data.sceneName;
});

obs.on("StreamStateChanged", (data) => {
  streamReplicant.value.streaming = data.outputActive;
});

obs.on("RecordStateChanged", async () => {
  const record = await obs.call("GetRecordStatus");
  streamReplicant.value.recording = record.outputActive;
  streamReplicant.value.recordPaused = record.outputPaused;
});

// Reconnect
obs.on("ConnectionClosed", () => {
  nodecg.log.warn("Lost connection to OBS. Retrying...");
  setTimeout(connectToOBS, 5000);
});

// NODECG -> OBS

nodecg.listenFor('obs-setScene', async (sceneName: string, ack) => {
  nodecg.log.info(`obs-setScene: ${sceneName}`);
  if (!enabled) {
    if (ack && !ack.handled) {
        ack(null, null);
    }
    return;
  }

  try {
    await obs.call("SetCurrentProgramScene", { sceneName: sceneName });
  } catch (err) {
    nodecg.log.error(`Failed to change scene to ${sceneName}:`, err);
    if (ack && !ack.handled) {
        ack(err, sceneName);
    }
  }
  if (ack && !ack.handled) {
      ack(null, sceneName);
  }
})

nodecg.listenFor('obs-setSpeakMuted', async (muted: boolean, ack) => {
  nodecg.log.info(`obs-setSpeakMuted: ${muted}`);
  if (!enabled || !speakInput) {
    if (ack && !ack.handled) {
        ack(null, null);
    }
    return;
  }

  try {
    await obs.call("SetInputMute", {
      inputName: speakInput,
      inputMuted: muted
    });
    streamReplicant.value.isSpeakMuted = muted;
  } catch (err) {
    nodecg.log.error(`Failed to set speak to mute: ${muted}:`, err);
    if (ack && !ack.handled) {
        ack(err, muted);
    }
  }
  if (ack && !ack.handled) {
      ack(null, muted);
  }
});

nodecg.listenFor('obs-setAmbientMuted', async (muted: boolean, ack) => {
  nodecg.log.info(`obs-setAmbientMuted: ${muted}`);
  if (!enabled || !ambientInput) {
    if (ack && !ack.handled) {
        ack(null, null);
    }
    return;
  }

  try {
    await obs.call("SetInputMute", {
      inputName: ambientInput,
      inputMuted: muted
    });
    streamReplicant.value.isAmbientMuted = muted;
  } catch (err) {
    nodecg.log.error(`Failed to set ambient to mute: ${muted}:`, err);
    if (ack && !ack.handled) {
        ack(err, null);
    }
  }
  if (ack && !ack.handled) {
      ack(null, muted);
  }
});

nodecg.listenFor('obs-setRecording', async (recording: boolean, ack) => {
  nodecg.log.info(`obs-setRecording: ${recording}`);
  if (!enabled) {
    if (ack && !ack.handled) {
        ack(null, null);
    }
    return;
  }

  try {
    if (recording) {
      await obs.call("StartRecord");
      streamReplicant.value.recording = true;
    } else {
      await obs.call("StopRecord");
      streamReplicant.value.recording = false;
    }
  } catch (err) {
    nodecg.log.error(`Failed to set recording: ${recording}:`, err);
    if (ack && !ack.handled) {
        ack(err, null);
    }
  }
  if (ack && !ack.handled) {
      ack(null, recording);
  }
});

nodecg.listenFor('obs-setRecordPaused', async (paused: boolean, ack) => {
  nodecg.log.info(`obs-setRecordPaused: ${paused}`);
  if (!enabled) {
    if (ack && !ack.handled) {
        ack(null, null);
    }
    return;
  }

  try {
    if (paused) {
      await obs.call("PauseRecord");
      streamReplicant.value.recordPaused = true;
    } else {
      await obs.call("ResumeRecord");
      streamReplicant.value.recordPaused = false;
    }
  } catch (err) {
    nodecg.log.error(`Failed to set recording paused: ${paused}:`, err);
    if (ack && !ack.handled) {
        ack(err, null);
    }
  }
  if (ack && !ack.handled) {
      ack(null, paused);
  }
});

// Initialize
setTimeout(connectToOBS, 100);
