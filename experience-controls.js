export const rooms = {
  living: { name: 'Living Area', finish: '#151417', artwork: 'assets/experience-living-room.png', devices: [
    ['Lights', '☀'], ['TV', '▣'], ['Fan', '✣'], ['AC', '❄'], ['Ceiling', '◉'], ['Curtain', '◫'], ['Pendant', '♢'], ['Floor lamp', '◒'],
  ] },
  kitchen: { name: 'Kitchen', finish: '#45413d', devices: [
    ['Ceiling', '☀'], ['Counter', '◒'], ['Pendant', '♢'], ['Exhaust', '✣'],
  ] },
  work: { name: 'Work Area', finish: '#243a45', devices: [
    ['Lights', '☀'], ['Table lamp', '◒'], ['Computer', '▣'], ['Accent light', '✦'],
  ] },
  bedroom: { name: 'Bedroom', finish: '#4c3635', devices: [
    ['Lights', '☀'], ['Bedside', '◒'], ['Fan', '✣'], ['AC', '❄'], ['Ceiling', '◉'], ['Curtain', '◫'], ['Reading', '♢'], ['Night light', '✦'],
  ] },
};

export function setupPhoneControls(app, onChange, roomArtwork) {
  const active = Object.fromEntries(Object.keys(rooms).map((id) => [id, new Set()]));
  let room = '';
  let deviceOpen = false;
  let remoteOpen = false;
  let notice = '';

  function set(id, index, enabled = !active[id].has(index)) {
    if (enabled) active[id].add(index);
    else active[id].delete(index);
    onChange(id, index, enabled);
    update();
  }

  function open(id = '', showDevice = false) {
    room = id;
    deviceOpen = showDevice;
    remoteOpen = false;
    notice = '';
    render();
  }

  function render() {
    const current = rooms[room];
    const product = current ? `${current.devices.length}S Touch Panel` : '';
    const artwork = current?.artwork ?? (current ? roomArtwork(room) : rooms.living.artwork);
    app.innerHTML = `
      <div class="experience-app-status" aria-hidden="true"><span>9:41</span><span>▴ ▪</span></div>
      <div class="experience-app-body">
        ${deviceOpen ? `
          <header><button type="button" data-room="${room}" aria-label="Back to ${current.name}">←</button><strong>${product}</strong><small class="experience-app-online">● Demo</small></header>
          <p class="experience-app-label">${current.name} · Capacitive touch panel</p>
          <div class="experience-app-switches">${current.devices.map(([name, icon], index) => `
            <button type="button" data-toggle="${index}" aria-pressed="false"><span aria-hidden="true">${icon}</span>${name}</button>`).join('')}</div>
          <footer><small data-count></small><button type="button" data-all-off>All off</button></footer>
          ${room === 'living' ? `<div class="experience-app-tools"><button type="button" data-voice>Voice control</button><button type="button" data-remote aria-expanded="${remoteOpen}">IR remote</button></div>
            ${remoteOpen ? '<div class="experience-app-tools" aria-label="Virtual IR remote"><button type="button" data-toggle="1" aria-pressed="false">TV</button><button type="button" data-toggle="2" aria-pressed="false">Fan</button><button type="button" data-toggle="3" aria-pressed="false">AC</button></div>' : ''}
            <small role="status" data-voice-status></small>` : ''}
        ` : `
          <header><strong>Smart Home</strong><small class="experience-app-online">● Demo</small></header>
          <nav aria-label="Smart Home rooms">${[['', 'All devices'], ...Object.entries(rooms).map(([id, data]) => [id, data.name])].map(([id, name]) => `
            <button type="button" data-room="${id}" aria-pressed="${room === id}">${name}</button>`).join('')}</nav>
          <div class="experience-app-hero" style="--room-art: url('${artwork}')">
            <strong>${current?.name ?? 'Smart Home'}</strong><small>${current ? '1 touch panel' : '4 rooms · 4 touch panels'}</small>
          </div>
          ${current ? '<div class="experience-app-quick"><strong>Quick controls</strong><button type="button" data-all-off>All off</button></div>' : ''}
          <h3>Devices</h3>
          <div class="experience-app-devices">${(current ? [[room, current]] : Object.entries(rooms)).map(([id, data]) => `
            <button type="button" data-device="${id}" style="--finish: ${data.finish}">
              <span class="experience-app-device-picture" aria-hidden="true">${Array.from({ length: data.devices.length }, () => '<i></i>').join('')}</span>
              <strong>${data.devices.length}S Touch Panel</strong><small>${data.name}</small>
            </button>`).join('')}</div>
        `}
      </div>`;
    update();
  }

  function update() {
    if (!deviceOpen) return;
    for (const button of app.querySelectorAll('[data-toggle]')) {
      button.setAttribute('aria-pressed', String(active[room].has(Number(button.dataset.toggle))));
      if (rooms[room].devices[Number(button.dataset.toggle)][0] === 'Curtain') {
        button.lastChild.textContent = active[room].has(Number(button.dataset.toggle)) ? 'Curtain open' : 'Curtain closed';
      }
    }
    app.querySelector('[data-count]').textContent = `${active[room].size} / ${rooms[room].devices.length} on`;
    const status = app.querySelector('[data-voice-status]');
    if (status) status.textContent = notice;
  }

  function voice() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      notice = 'Voice control is unavailable in this browser.';
      update();
      return;
    }
    const recognition = new Recognition();
    recognition.lang = 'en-US';
    recognition.onresult = ({ results }) => {
      const command = results[0][0].transcript.toLowerCase();
      const index = /\b(tv|television)\b/.test(command) ? 1 : /\bfan\b/.test(command) ? 2 : /\b(ac|a c|air condition(?:er|ing))\b/.test(command) ? 3 : -1;
      const power = command.match(/\b(on|off)\b/);
      notice = index < 0 || !power ? 'Try saying “turn on the fan”.' : `${rooms.living.devices[index][0]} turned ${power[1]}.`;
      if (index >= 0 && power) set('living', index, power[1] === 'on');
      update();
    };
    recognition.onerror = () => {
      notice = 'Voice input is unavailable. Use the phone controls or IR remote.';
      update();
    };
    notice = 'Listening. Try “turn on the TV”.';
    update();
    try {
      recognition.start();
    } catch {
      notice = 'Voice input could not start.';
      update();
    }
  }

  app.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if ('room' in button.dataset) open(button.dataset.room);
    else if ('device' in button.dataset) open(button.dataset.device, true);
    else if ('toggle' in button.dataset) set(room, Number(button.dataset.toggle));
    else if ('allOff' in button.dataset) for (const index of active[room]) set(room, index, false);
    else if ('voice' in button.dataset) voice();
    else if ('remote' in button.dataset) {
      remoteOpen = !remoteOpen;
      render();
      app.querySelector('[data-remote]').focus();
    }
  });
  open();
  return { open, toggle: set };
}
