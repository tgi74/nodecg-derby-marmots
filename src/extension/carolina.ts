import { nodecg } from "./util/nodecg.js";
import { carolinaReplicant } from './util/replicants.js';

const carolinaAddress = nodecg.bundleConfig.carolinaAddress;

let ws: WebSocket | undefined = undefined;

function connectToWS() {
  if (!carolinaAddress)
    return;

  nodecg.log.info('Connecting to Carolina WS');
  const url = `${carolinaAddress.replace('http://', 'ws://').replace('https://', 'wss://')}/WS/?source=/nodecg`;
  ws = new WebSocket(url);
  ws.addEventListener('open', onOpen);
  ws.addEventListener('message', onMessage);
  ws.addEventListener('close', onClose);
  ws.addEventListener('error', onClose);
}

function onOpen() {
  register();
  nodecg.log.info('Connected to Carolina WS');
  carolinaReplicant.value.isConnected = true;
}

function onClose() {
  carolinaReplicant.value.isConnected = false;
  if (!ws)
    return;

  ws = undefined;
  setTimeout(connectToWS, 3000);
}

function ping() {
  if (!ws)
    return;

  try {
    ws.send('{"action":"Ping"}');
  } catch (err) {
    nodecg.log.error('Failed to ping', err);
    ws.close();
  }
}

function register() {
  if (!ws)
    return;

  try {
    ws.send('{"action":"Register", "paths": ["ScoreBoard.Settings.Setting(Overlay.Interactive.Panel)", "ScoreBoard.CurrentGame.Team(1).Position(Jammer).PenaltyBox", "ScoreBoard.CurrentGame.Team(2).Position(Jammer).PenaltyBox"]}');
    nodecg.log.info('Registered');
  } catch (err) {
    nodecg.log.error('Failed to register', err);
  }
}

function onMessage(ev: MessageEvent) {
  const json = ev.data as string;
  if (!json) {
    nodecg.log.error('Received bad data');
    nodecg.log.error(json);
  }
  const data = JSON.parse(json);
  if (Object.keys(data).includes("Pong")) {
    return;
  }
  if (data["state"] && Object.keys(data["state"]).includes("ScoreBoard.Settings.Setting(Overlay.Interactive.Panel)")) {
    const panel = data["state"]["ScoreBoard.Settings.Setting(Overlay.Interactive.Panel)"];
    carolinaReplicant.value.panel = panel;
    nodecg.log.info('Updated panel: ' + panel);
    return;
  }
  if (data["state"] && Object.keys(data["state"]).includes("ScoreBoard.CurrentGame.Team(1).Position(Jammer).PenaltyBox")) {
    const isPenaltyBox = data["state"]["ScoreBoard.CurrentGame.Team(1).Position(Jammer).PenaltyBox"];
    carolinaReplicant.value.team1JammerInBox = isPenaltyBox;
    nodecg.log.info('Updated team1JammerInBox: ' + isPenaltyBox);
    return;
  }
  if (data["state"] && Object.keys(data["state"]).includes("ScoreBoard.CurrentGame.Team(2).Position(Jammer).PenaltyBox")) {
    const isPenaltyBox = data["state"]["ScoreBoard.CurrentGame.Team(2).Position(Jammer).PenaltyBox"];
    carolinaReplicant.value.team2JammerInBox = isPenaltyBox;
    nodecg.log.info('Updated team2JammerInBox: ' + isPenaltyBox);
    return;
  }
  nodecg.log.warn('Unhandled data: ' + json);
}


// 'PPJBox' = Points per Jam Stats
// '' = Nothing
nodecg.listenFor('carolina-setInteractivePanel', async (panel: string, ack) => {
  nodecg.log.info(`carolina-setInteractivePanel: ${panel}`);
  if (!ws) {
    if (ack && !ack.handled) {
        ack(null, null);
    }
    return;
  }

  try {
    ws.send(`{"action":"Set","key":"ScoreBoard.Settings.Setting(Overlay.Interactive.Panel)","value":"${panel}","flag":""}`);
  } catch (err) {
    nodecg.log.error(`Failed to change panel to ${panel}:`, err);
    if (ack && !ack.handled) {
        ack(err, panel);
    }
  }
  if (ack && !ack.handled) {
      ack(null, panel);
  }
})

setTimeout(connectToWS, 100);
setInterval(ping, 30000);
