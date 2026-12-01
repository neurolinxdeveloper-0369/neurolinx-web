import { rooms } from './experience-controls.js';

export function interpretVoice(transcript, currentRoom) {
  const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const command = ` ${normalize(transcript)} `;
  const includes = (phrase) => command.includes(` ${phrase} `);
  const roomAliases = {
    living: ['living room', 'living area', 'hall'],
    kitchen: ['kitchen'],
    work: ['work area', 'workspace', 'office'],
    bedroom: ['bedroom', 'bed room'],
  };
  const room = Object.keys(roomAliases).find((id) => roomAliases[id].some(includes)) ?? currentRoom;
  const devices = rooms[room].devices;
  const aliases = { AC: ['a c', 'air conditioner', 'air conditioning'], TV: ['television'], Computer: ['pc', 'monitor'], Curtain: ['curtains'] };
  const device = devices.flatMap(([name], index) =>
    [normalize(name), ...(aliases[name] ?? [])].map((phrase) => ({ index, phrase })))
    .filter(({ phrase }) => includes(phrase))
    .sort((first, second) => second.phrase.length - first.phrase.length)[0];
  const power = command.match(/\b(turn on|turn off|switch on|switch off|on|off|open|close)\b/)?.[0];
  if (device && power) {
    const name = devices[device.index][0];
    if (!['open', 'close'].includes(power) || name === 'Curtain') {
      const enabled = power.endsWith('on') || power === 'open';
      const state = name === 'Curtain' ? (enabled ? 'open' : 'closed') : (enabled ? 'on' : 'off');
      return { room, index: device.index, enabled, reply: `${name} ${state} in the ${rooms[room].name}.` };
    }
  }
  if (includes('good morning') || includes('good moring')) return { reply: 'Good morning! How can I help?' };
  return { reply: 'Sorry, I didn’t understand that.' };
}

export function setupVoice(button, status, currentRoom, toggleDevice, onListeningChange) {
  let session;

  function stop(message = '') {
    const previous = session;
    session = undefined;
    if (previous) {
      previous.abort();
      window.speechSynthesis?.cancel();
    }
    button.setAttribute('aria-pressed', 'false');
    button.textContent = 'Alexa off';
    status.textContent = message;
    onListeningChange(false);
  }

  button.addEventListener('click', () => {
    if (session) {
      stop();
      return;
    }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      status.textContent = 'Voice recognition is unavailable in this browser.';
      return;
    }
    const recognition = new Recognition();
    session = recognition;
    recognition.lang = 'en-US';
    let hearing = false;
    let speaking = false;
    function listen() {
      if (session !== recognition || hearing || speaking) return;
      try {
        recognition.start();
        hearing = true;
      } catch {
        stop('Voice input could not start.');
      }
    }
    recognition.onstart = () => {
      if (session !== recognition) return;
      button.textContent = 'Alexa on';
      button.setAttribute('aria-pressed', 'true');
      onListeningChange(true);
      if (!status.textContent || status.textContent === 'Waiting for microphone access…') status.textContent = 'Listening…';
    };
    recognition.onend = () => {
      hearing = false;
      listen();
    };
    recognition.onerror = ({ error }) => {
      if (session !== recognition || ['aborted', 'no-speech'].includes(error)) return;
      stop(error === 'not-allowed' || error === 'service-not-allowed'
        ? 'Allow microphone access in your browser to use Alexa.'
        : 'Voice recognition is unavailable right now.');
    };
    recognition.onresult = ({ results }) => {
      if (session !== recognition || speaking) return;
      const response = interpretVoice(results[0][0].transcript, currentRoom());
      if (response.room) toggleDevice(response.room, response.index, response.enabled);
      status.textContent = response.reply;
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
      speaking = true;
      recognition.abort();
      const utterance = new SpeechSynthesisUtterance(response.reply);
      utterance.lang = 'en-US';
      utterance.onend = utterance.onerror = () => {
        speaking = false;
        listen();
      };
      window.speechSynthesis.speak(utterance);
    };
    status.textContent = 'Waiting for microphone access…';
    listen();
  });
  return stop;
}
