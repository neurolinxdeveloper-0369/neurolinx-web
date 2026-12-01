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

export function setupPhoneControls(app, onChange, roomArtwork, handheld, toggleVoice) {
  const active = Object.fromEntries(Object.keys(rooms).map((id) => [id, new Set()]));
  let room = '';
  let deviceOpen = false;
  let remoteOpen = false;
  let remoteRoom;
  const handheldButtons = handheld.querySelector('[data-remote-switches]');
  const remoteKeys = (id, numbered = false) => rooms[id].devices.map(([name, icon], index) => `
    <button type="button" data-toggle="${index}" aria-pressed="false"><span aria-hidden="true">${numbered ? index + 1 : icon} </span>${name}</button>`).join('');
  handheldButtons.addEventListener('click', (event) => {
    const button = event.target.closest('[data-toggle]');
    if (button) set(remoteRoom, Number(button.dataset.toggle));
  });
  handheld.querySelector('[data-remote-power]').addEventListener('click', () => {
    for (const index of active[remoteRoom]) set(remoteRoom, index, false);
  });

  function showRemote(id) {
    remoteRoom = id;
    handheld.querySelector('[data-remote-title]').textContent = `${rooms[id].name} · IR remote`;
    handheldButtons.innerHTML = remoteKeys(id, true);
    update();
  }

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
          <div class="experience-app-tools">
            ${room === 'living' ? '<button type="button" data-voice>Voice control</button>' : ''}
            <button type="button" data-remote aria-controls="experience-ir-remote" aria-expanded="${remoteOpen}">IR remote</button>
          </div>
          <div class="experience-app-tools experience-app-remote" id="experience-ir-remote" role="group" aria-label="${current.name} virtual IR remote" ${remoteOpen ? '' : 'hidden'}>
            ${remoteKeys(room)}
          </div>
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
    if (remoteRoom) updateKeys(handheldButtons, remoteRoom);
    if (!deviceOpen) return;
    updateKeys(app, room);
    app.querySelector('[data-count]').textContent = `${active[room].size} / ${rooms[room].devices.length} on`;
  }

  function updateKeys(container, id) {
    for (const button of container.querySelectorAll('[data-toggle]')) {
      const index = Number(button.dataset.toggle);
      const enabled = active[id].has(index);
      button.setAttribute('aria-pressed', String(enabled));
      if (rooms[id].devices[index][0] === 'Curtain') button.lastChild.textContent = enabled ? 'Curtain open' : 'Curtain closed';
    }
  }

  app.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if ('room' in button.dataset) open(button.dataset.room);
    else if ('device' in button.dataset) open(button.dataset.device, true);
    else if ('toggle' in button.dataset) set(room, Number(button.dataset.toggle));
    else if ('allOff' in button.dataset) for (const index of active[room]) set(room, index, false);
    else if ('voice' in button.dataset) toggleVoice();
    else if ('remote' in button.dataset) {
      remoteOpen = !remoteOpen;
      button.setAttribute('aria-expanded', String(remoteOpen));
      app.querySelector('#experience-ir-remote').hidden = !remoteOpen;
    }
  });
  open();
  return { open, showRemote, toggle: set };
}
