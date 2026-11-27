'use strict';

(() => {
  const $ = (selector) => document.querySelector(selector);
  const paths = {
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h1m4 0h1m4 0h1M6 12h1m4 0h1m4 0h1M7 16h10"/>',
    shapes: '<rect x="3" y="3" width="7" height="7" rx="1"/><circle cx="17" cy="7" r="4"/><path d="m6.5 14 4.5 7H2Zm8 0h7v7h-7z"/>',
    card: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M7 15h4"/>',
    button: '<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M7 12h10m-3-3 3 3-3 3"/>',
    type: '<path d="M4 6V3h16v3M12 3v18m-4 0h8"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m6-18v18M3 9h18M3 15h18"/>',
    scan: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
    play: '<path d="m8 5 11 7-11 7Z"/>',
    pause: '<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>',
    restart: '<path d="M4 9a8 8 0 1 1 0 7M4 3v6h6"/>',
    repeat: '<path d="m16 2 4 4-4 4M4 11V8a2 2 0 0 1 2-2h14M8 22l-4-4 4-4m12-1v3a2 2 0 0 1-2 2H4"/>',
    keyframes: '<path d="m7 5 5 7-5 7-5-7Zm10 0 5 7-5 7-5-7Z"/>',
    code: '<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>',
    reset: '<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6m3-4v6l4 2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    palette: '<path d="M21 12a9 9 0 1 0-9 9h1a2 2 0 0 0 1.5-3.3 1.5 1.5 0 0 1 1-2.7H18a3 3 0 0 0 3-3Z"/><path d="M7 10h.01M10 6h.01M15 7h.01M6 15h.01" stroke-width="3"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    sparkles: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5ZM20 2v4m-2-2h4"/>',
    float: '<path d="M4 16c4-4 12 4 16 0M4 20c4-4 12 4 16 0"/><rect x="8" y="3" width="8" height="8" rx="2"/>',
    fade: '<rect x="5" y="5" width="14" height="14" rx="3" stroke-dasharray="2 3"/><path d="M12 5h4a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-4Z" fill="currentColor" stroke="none"/>',
    slide: '<path d="M3 12h15m-5-5 5 5-5 5M21 4v16"/>',
    scale: '<rect x="3" y="13" width="8" height="8" rx="1"/><path d="M3 9V3h18v18h-6M11 13 20 4m-6 0h6v6"/>',
    rotate: '<path d="M4 9a8 8 0 1 1 0 7M4 3v6h6"/><path d="m12 8 4 4-4 4-4-4Z"/>',
    bounce: '<path d="M3 21h18M6 17c0-10 12-10 12 0M9 14l-3 3-3-3m12 0 3 3 3-3"/><circle cx="12" cy="4" r="2"/>',
    entrance: '<path d="M14 3h7v18h-7M3 12h13m-5-5 5 5-5 5"/>',
    exit: '<path d="M10 3H3v18h7m-2-9h13m-5-5 5 5-5 5"/>',
    hover: '<path d="m5 3 3 17 4-6 7-2Z"/><path d="m17 3 1 2m3 2-2 1"/>',
    loading: '<path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.sparkles}</svg>`;
  document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
  document.querySelectorAll('[data-object]').forEach(el => el.setAttribute('aria-label',`${el.dataset.object[0].toUpperCase()}${el.dataset.object.slice(1)} preview`));

  const categories = ['Continuous motion', 'Entrance', 'Fade', 'Slide', 'Scale', 'Rotate', 'Bounce', 'Exit', 'Hover effects', 'Loading'];
  const definitions = [
    ['float', 'Float', 'Continuous motion', 'A quiet moment of weightlessness.', 'float', {duration:2.4,y:-24}],
    ['breathe', 'Breathe', 'Continuous motion', 'Room to breathe. Space to move.', 'scale', {duration:3,scale:1.09}],
    ['swing', 'Pendulum', 'Continuous motion', 'An easy rhythm, from side to side.', 'rotate', {duration:2,rotation:12}],
    ['rise', 'Soft rise', 'Entrance', 'A considered entrance for your next idea.', 'entrance', {duration:0.8,y:40,scale:0.96,iterations:'1',easing:'ease-out'}],
    ['reveal', 'Curtain reveal', 'Entrance', 'Let your content take the stage.', 'entrance', {duration:1,iterations:'1',easing:'cubic-bezier(0.76, 0, 0.24, 1)'}],
    ['flip', 'Flip in', 'Entrance', 'A new perspective on the familiar.', 'rotate', {duration:0.9,rotation:90,iterations:'1',easing:'ease-out'}],
    ['fade-in', 'Fade in', 'Fade', 'Make an understated first impression.', 'fade', {duration:1,iterations:'1'}],
    ['fade-out', 'Fade out', 'Fade', 'A graceful way to leave the scene.', 'fade', {duration:1,iterations:'1'}],
    ['fade-pulse', 'Fade pulse', 'Fade', 'A gentle signal that something is alive.', 'fade', {duration:2}],
    ['slide-up', 'Slide up', 'Slide', 'Lift content into view.', 'slide', {duration:0.7,y:80,iterations:'1',easing:'ease-out'}],
    ['slide-down', 'Slide down', 'Slide', 'Drop into place with purpose.', 'slide', {duration:0.7,y:-80,iterations:'1',easing:'ease-out'}],
    ['slide-left', 'Slide left', 'Slide', 'A fresh idea from the right.', 'slide', {duration:0.7,x:100,iterations:'1',easing:'ease-out'}],
    ['slide-right', 'Slide right', 'Slide', 'Move the conversation forward.', 'slide', {duration:0.7,x:-100,iterations:'1',easing:'ease-out'}],
    ['zoom-in', 'Zoom in', 'Scale', 'Small beginnings. Full presence.', 'scale', {duration:0.7,scale:0.5,iterations:'1',easing:'ease-out'}],
    ['zoom-out', 'Zoom out', 'Scale', 'Find the right size for your idea.', 'scale', {duration:0.7,scale:1.5,iterations:'1',easing:'ease-out'}],
    ['pop', 'Pop in', 'Scale', 'A little energy goes a long way.', 'scale', {duration:0.6,scale:0.5,iterations:'1',easing:'ease-out'}],
    ['spin', 'Spin', 'Rotate', 'A full turn. Endless possibilities.', 'rotate', {duration:2,rotation:360,easing:'linear'}],
    ['rotate-in', 'Rotate in', 'Rotate', 'Enter from a different angle.', 'rotate', {duration:0.8,rotation:-90,scale:0.7,iterations:'1'}],
    ['tilt', 'Tilt', 'Rotate', 'Add an unexpected point of view.', 'rotate', {duration:1.8,rotation:8}],
    ['bounce', 'Bounce', 'Bounce', 'A playful rhythm with a soft landing.', 'bounce', {duration:1.5,y:-55}],
    ['rubber', 'Rubber band', 'Bounce', 'Stretch the possibilities.', 'bounce', {duration:1.1,scale:1.25,iterations:'1'}],
    ['hop', 'Happy hop', 'Bounce', 'A small leap of enthusiasm.', 'bounce', {duration:1.2,y:-45,rotation:12}],
    ['fly-out', 'Fly away', 'Exit', 'Give your content a proper send-off.', 'exit', {duration:0.8,x:140,y:-60,rotation:15,iterations:'1',easing:'ease-in'}],
    ['shrink-out', 'Shrink away', 'Exit', 'Leave a little room for what comes next.', 'exit', {duration:0.6,scale:0.1,iterations:'1',easing:'ease-in'}],
    ['hover-lift', 'Lift', 'Hover effects', 'A tactile response to a little attention.', 'hover', {duration:0.3,y:-10,iterations:'1',easing:'ease-out'}],
    ['hover-grow', 'Grow', 'Hover effects', 'Make the next action feel inviting.', 'hover', {duration:0.3,scale:1.08,iterations:'1',easing:'ease-out'}],
    ['hover-nudge', 'Nudge', 'Hover effects', 'Point people in the right direction.', 'hover', {duration:0.3,x:8,iterations:'1',easing:'ease-out'}],
    ['orbit', 'Orbit', 'Loading', 'Always on the way to something good.', 'loading', {duration:2,x:30,y:30,rotation:360,easing:'linear'}],
    ['loading-pulse', 'Heartbeat', 'Loading', 'A reassuring sign of progress.', 'loading', {duration:1.4,scale:1.15}],
    ['blink', 'Blink', 'Loading', 'A simple signal. Perfectly timed.', 'loading', {duration:1.2,easing:'steps(6, end)'}]
  ];
  const presets = definitions.map(([id,name,category,description,glyph,defaults]) => ({id,name,category,description,glyph,defaults}));
  const base = {duration:1,delay:0,easing:'ease-in-out',iterations:'infinite',direction:'normal',x:0,y:0,scale:1,rotation:0,intensity:100,bezier:[0.25,0.1,0.25,1]};
  const bounds = {duration:[0.1,20],delay:[0,20],x:[-200,200],y:[-200,200],scale:[0.1,2.5],rotation:[-360,360],intensity:[0,200]};
  const storageKey = 'stillform-motion-v1';
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey) || 'null'); } catch { /* Storage may be disabled. */ }
  const defaultReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = {
    preset: presets.some(p => p.id === saved?.preset) ? saved.preset : 'float',
    favorites: new Set(Array.isArray(saved?.favorites) ? saved.favorites.filter(id => presets.some(p => p.id === id)) : []),
    object: ['shape','card','button','text'].includes(saved?.object) ? saved.object : 'shape',
    background: ['dark','light','warm','transparent','custom'].includes(saved?.background) ? saved.background : 'dark',
    backgroundColor: validColor(saved?.backgroundColor) ? saved.backgroundColor : '#29352d',
    color: validColor(saved?.color) ? saved.color : '#c4f66a',
    textColor: validColor(saved?.textColor) ? saved.textColor : '#191c18',
    text: typeof saved?.text === 'string' ? saved.text.slice(0,50) : 'Make your move.',
    grid: typeof saved?.grid === 'boolean' ? saved.grid : true,
    reduced: typeof saved?.reduced === 'boolean' ? saved.reduced : defaultReduced,
    speed: [0.25,0.5,1,1.5,2].includes(saved?.speed) ? saved.speed : 1,
    edits: {}, category:'all', query:'', favoritesOnly:false
  };
  if (saved?.edits && typeof saved.edits === 'object') {
    for (const p of presets) if (saved.edits[p.id]) state.edits[p.id] = sanitize(saved.edits[p.id], p);
  }
  let settings = getSettings();
  let animation = null;
  let hoverReturn = false;
  let toastTimer;
  let saveTimer;
  let generatedCSS = '';
  let lastTimelineValue = -1;
  const preview = $('#preview-object');
  const transformFields = [
    {id:'x',label:'Translate X',min:-200,max:200,step:1,unit:'px'},
    {id:'y',label:'Translate Y',min:-200,max:200,step:1,unit:'px'},
    {id:'scale',label:'Scale',min:0.1,max:2.5,step:0.01,unit:'×'},
    {id:'rotation',label:'Rotation',min:-360,max:360,step:1,unit:'°'},
    {id:'intensity',label:'Intensity',min:0,max:200,step:1,unit:'%'}
  ];
  $('#transform-controls').innerHTML = transformFields.map(f => `<div class="control"><div class="control-heading"><label for="${f.id}">${f.label}</label><div class="value-input"><input type="number" id="${f.id}-value" min="${f.min}" max="${f.max}" step="${f.step}" aria-label="${f.label} ${f.unit}"><span>${f.unit}</span></div></div><input type="range" id="${f.id}" min="${f.min}" max="${f.max}" step="${f.step}" data-setting="${f.id}"></div>`).join('');
  categories.forEach(category => { const option = document.createElement('option'); option.value = category; option.textContent = category; $('#category').append(option); });

  function validColor(value) { return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value); }
  function sanitize(value, preset) {
    const result = {...base,...preset.defaults,bezier:[...base.bezier]};
    for (const [key,[min,max]] of Object.entries(bounds)) if (Number.isFinite(Number(value[key]))) result[key] = Math.min(max,Math.max(min,Number(value[key])));
    if (['1','2','3','5','10','infinite'].includes(String(value.iterations))) result.iterations = String(value.iterations);
    if (['normal','reverse','alternate','alternate-reverse'].includes(value.direction)) result.direction = value.direction;
    const allowedEasing = Array.from($('#easing').options).map(o => o.value);
    if (allowedEasing.includes(value.easing)) result.easing = value.easing;
    if (Array.isArray(value.bezier) && value.bezier.length === 4 && value.bezier.every(Number.isFinite)) result.bezier = value.bezier.map((v,i) => Math.max(i%2?-3:0,Math.min(i%2?3:1,v)));
    return result;
  }
  function currentPreset() { return presets.find(p => p.id === state.preset); }
  function getSettings() { return {...base,...currentPreset().defaults,...state.edits[state.preset],bezier:[...(state.edits[state.preset]?.bezier || base.bezier)]}; }
  function persist() {
    state.edits[state.preset] = {...settings};
    try {
      localStorage.setItem(storageKey, JSON.stringify({...state,favorites:[...state.favorites],category:undefined,query:undefined,favoritesOnly:undefined}));
      $('#save-status').textContent = 'Saved on this device';
    } catch { $('#save-status').textContent = 'Session only · storage unavailable'; }
  }
  function queueSave() { clearTimeout(saveTimer); saveTimer = setTimeout(persist,180); }
  function toast(message) { clearTimeout(toastTimer); $('#toast').textContent = message; $('#toast').classList.add('visible'); toastTimer = setTimeout(() => $('#toast').classList.remove('visible'),2400); }
  function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  function renderLibrary() {
    const filtered = presets.filter(p => (state.category === 'all' || p.category === state.category) && (!state.favoritesOnly || state.favorites.has(p.id)) && `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(state.query.toLowerCase()));
    $('#preset-list').innerHTML = filtered.length ? categories.map(category => {
      const group = filtered.filter(p => p.category === category);
      return group.length ? `<div class="preset-group-title">${category}<span class="sr-only"> animations</span></div>${group.map(p => `<div class="preset-row${p.id === state.preset ? ' selected' : ''}"><button class="preset-select" data-preset="${p.id}" aria-pressed="${p.id === state.preset}"><span class="preset-visual">${icon(p.glyph)}</span><span class="preset-info"><span class="preset-name">${p.name}</span><span class="preset-meta">${p.defaults.duration.toFixed(1)}s <span aria-hidden="true">·</span> ${p.defaults.iterations === '1' ? p.category === 'Hover effects' ? 'Interaction' : 'One shot' : 'Loop'}</span></span></button><button class="favorite-button${state.favorites.has(p.id) ? ' is-favorite' : ''}" data-favorite="${p.id}" aria-label="${state.favorites.has(p.id) ? 'Unfavorite' : 'Favorite'} ${p.name}" aria-pressed="${state.favorites.has(p.id)}">${icon('star')}</button></div>`).join('')}` : '';
    }).join('') : `<div class="empty-state"><strong>${state.favoritesOnly ? 'Your favorites live here.' : 'No motion found.'}</strong>${state.favoritesOnly && !state.query ? 'Tap a star on any preset to keep it close.' : 'Try another search or category.'}</div>`;
    $('#favorite-count').textContent = state.favorites.size;
    $('#total-count').textContent = filtered.length;
    $('#all-count').textContent = presets.length;
  }

  function renderObject() {
    preview.className = `preview-object object-${state.object}`;
    const text = escapeHTML(state.text || 'Make your move.');
    const markup = {
      shape:'<div class="shape-art" aria-hidden="true"><span></span><span></span><span></span><span></span></div>',
      card:`<div class="sample-card-top">${icon('sparkles')}<span>AN IDEA IN MOTION</span></div><div class="sample-card-title">${text}</div><div class="sample-card-detail">Good things don’t stand still.</div><div class="sample-card-bottom"><span>STILLFORM STUDIO</span>${icon('arrow')}</div>`,
      button:`<span>${text}</span>${icon('arrow')}`,
      text
    };
    preview.innerHTML = markup[state.object];
    preview.style.setProperty('--object',state.color);
    preview.style.setProperty('--object-text',state.textColor);
    document.querySelectorAll('[data-object]').forEach(el => { const active = el.dataset.object === state.object; el.classList.toggle('active',active); el.setAttribute('aria-pressed',active); });
  }
  function renderBackground() {
    $('#canvas').dataset.background = state.background;
    $('#canvas').classList.toggle('grid',state.grid);
    $('#canvas').style.backgroundColor = state.background === 'custom' ? state.backgroundColor : '';
    $('#grid-toggle').setAttribute('aria-pressed',state.grid);
    document.querySelectorAll('button[data-background]').forEach(el => { const active = el.dataset.background === state.background; el.classList.toggle('active',active); el.setAttribute('aria-pressed',active); });
    $('#background-color').value = state.backgroundColor;
  }
  function renderControls() {
    for (const key of Object.keys(bounds)) {
      const range = $(`#${key}`);
      range.max = Math.max(Number(range.getAttribute('max')),settings[key]);
      range.value = settings[key];
      $(`#${key}-value`).value = settings[key];
      paintRange(range);
    }
    for (const key of ['easing','iterations','direction']) $(`#${key}`).value = settings[key];
    ['x1','y1','x2','y2'].forEach((name,i) => { $(`#bezier-${name}`).value = settings.bezier[i]; });
    $('#bezier-custom').hidden = settings.easing !== 'custom';
    $('#loop-toggle').setAttribute('aria-pressed',settings.iterations === 'infinite');
    $('#object-color').value = state.color;
    $('#text-color').value = state.textColor;
    $('#object-color-label').textContent = state.color.toUpperCase();
    $('#text-color-label').textContent = state.textColor.toUpperCase();
    $('#preview-text').value = state.text;
    $('#playback-speed').value = state.speed;
    $('#motion-preference').textContent = `Reduced motion: ${state.reduced ? 'on' : 'off'}`;
    $('#motion-preference').setAttribute('aria-pressed',state.reduced);
    const p = currentPreset();
    $('#active-name').textContent = p.name;
    $('#canvas-preset').textContent = p.name.toUpperCase();
    $('#canvas-description').textContent = p.description;
    $('#track-name').textContent = p.name;
    $('#transform-note').textContent = p.category === 'Hover effects' ? 'Interaction preview loops. Export runs on hover and keyboard focus.' : p.id === 'flip' ? 'Rotation controls the 3D flip. Intensity scales the full transform.' : 'Values define the motion range. Intensity scales the full transform.';
    updateEasing();
    updateRuler();
  }
  function paintRange(el) { el.style.setProperty('--range',`${(Number(el.value)-Number(el.min))/(Number(el.max)-Number(el.min))*100}%`); }
  function easing() { return settings.easing === 'custom' ? `cubic-bezier(${settings.bezier.join(', ')})` : settings.easing; }
  function updateEasing() {
    const value = easing();
    const curves = {ease:[0.25,0.1,0.25,1],'ease-in':[0.42,0,1,1],'ease-out':[0,0,0.58,1],'ease-in-out':[0.42,0,0.58,1],linear:[0,0,1,1]};
    const coords = curves[value] || (value.startsWith('cubic-bezier') ? value.match(/-?\d*\.?\d+/g).map(Number) : null);
    const path = coords ? `M0 42 C${coords[0]*240} ${42-coords[1]*40} ${coords[2]*240} ${42-coords[3]*40} 240 2` : 'M0 42 H40 V35 H80 V28 H120 V21 H160 V14 H200 V7 H240 V2';
    $('#easing-curve').setAttribute('d',path);
    $('#easing-label').textContent = value;
    $('#bezier-custom').hidden = settings.easing !== 'custom';
  }
  function round(n) { return Math.round(n*10000)/10000; }
  function frames() {
    const {x,y,scale,rotation,intensity} = settings;
    const strength = intensity/100;
    const transform = (dx=0,dy=0,s=1,r=0) => `translate(${round(dx*strength)}px, ${round(dy*strength)}px) scale(${round(1+(s-1)*strength)}) rotate(${round(r*strength)}deg)`;
    const idle = transform();
    const moved = transform(x,y,scale,rotation);
    const f = (offset,t,extra={}) => ({offset,transform:t,...extra});
    const start = (opacity=1) => f(0,moved,{opacity});
    const end = (opacity=1) => f(1,idle,{opacity});
    switch(state.preset) {
      case 'float': case 'breathe': return [f(0,idle),f(.5,moved),f(1,idle)];
      case 'swing': return [f(0,transform(-x,-y,scale,-rotation)),f(.5,moved),f(1,transform(-x,-y,scale,-rotation))];
      case 'rise': case 'fade-in': case 'slide-up': case 'slide-down': case 'slide-left': case 'slide-right': case 'zoom-in': case 'zoom-out': case 'rotate-in': return [start(0),end()];
      case 'fade-out': return [f(0,idle,{opacity:1}),f(1,moved,{opacity:0})];
      case 'fade-pulse': return [f(0,idle,{opacity:1}),f(.5,moved,{opacity:.25}),f(1,idle,{opacity:1})];
      case 'reveal': return [f(0,moved,{clipPath:'inset(100% 0 0 0)',opacity:0}),f(1,idle,{clipPath:'inset(0% 0 0 0)',opacity:1})];
      case 'flip': return [f(0,`${transform(x,y,scale)} perspective(600px) rotateY(${round(rotation*strength)}deg)`,{opacity:0}),f(1,`${idle} perspective(600px) rotateY(0deg)`,{opacity:1})];
      case 'pop': return [start(0),f(.65,transform(-x*.1,-y*.1,1+(1-scale)*.25,-rotation*.1),{opacity:1}),end()];
      case 'spin': return [f(0,idle),f(1,moved)];
      case 'tilt': return [f(0,idle),f(.25,moved),f(.75,transform(-x,-y,scale,-rotation)),f(1,idle)];
      case 'bounce': return [f(0,idle),f(.3,moved),f(.5,idle),f(.65,transform(x*.5,y*.5,1+(scale-1)*.5,rotation*.5)),f(.8,idle),f(.9,transform(x*.15,y*.15,1+(scale-1)*.15,rotation*.15)),f(1,idle)];
      case 'rubber': return [f(0,idle),f(.3,`${transform(x,y,scale,rotation)} scaleY(${round(1-(scale-1)*strength*.8)})`),f(.45,transform(-x*.3,-y*.3,1-(scale-1)*.6,-rotation*.3)),f(.6,transform(x*.2,y*.2,1+(scale-1)*.3,rotation*.2)),f(.75,transform(0,0,1-(scale-1)*.15)),f(1,idle)];
      case 'hop': return [f(0,idle),f(.3,transform(x,y,scale,-rotation)),f(.5,idle),f(.7,transform(-x*.6,y*.6,scale,rotation)),f(1,idle)];
      case 'fly-out': case 'shrink-out': return [f(0,idle,{opacity:1}),f(1,moved,{opacity:0})];
      case 'hover-lift': case 'hover-grow': case 'hover-nudge': return [f(0,idle),f(1,moved)];
      case 'orbit': return [f(0,transform(x,0,1,0)),f(.25,transform(0,y,scale,rotation*.25)),f(.5,transform(-x,0,1,rotation*.5)),f(.75,transform(0,-y,scale,rotation*.75)),f(1,transform(x,0,1,rotation))];
      case 'loading-pulse': return [f(0,idle),f(.15,moved),f(.3,idle),f(.45,transform(x*.6,y*.6,1+(scale-1)*.6,rotation*.6)),f(.6,idle),f(1,idle)];
      case 'blink': return [f(0,idle,{opacity:1}),f(.5,moved,{opacity:.15}),f(1,idle,{opacity:1})];
      default: return [start(),end()];
    }
  }
  function isHover() { return currentPreset().category === 'Hover effects'; }
  function buildAnimation(shouldPlay = true) {
    animation?.cancel();
    hoverReturn = false;
    const hover = isHover();
    // CSS applies timing functions between keyframes, rather than over the whole effect.
    const previewDirection = hover ? (['reverse','alternate-reverse'].includes(settings.direction) ? 'alternate-reverse' : 'alternate') : settings.direction;
    animation = preview.animate(frames().map(frame => ({...frame,easing:easing()})),{duration:settings.duration*1000,delay:settings.delay*1000,easing:'linear',iterations:hover ? Infinity : settings.iterations === 'infinite' ? Infinity : Number(settings.iterations),direction:previewDirection,fill:'both'});
    animation.playbackRate = state.speed;
    if (!shouldPlay || state.reduced) animation.pause();
    animation.onfinish = updatePlayButton;
    lastTimelineValue = -1;
    updatePlayButton();
    updateRuler();
    updateCSS();
  }
  function updatePlayButton() {
    const playing = animation?.playState === 'running';
    $('#play-pause').innerHTML = icon(playing?'pause':'play');
    $('#play-pause').setAttribute('aria-label',playing?'Pause animation':'Play animation');
  }
  function playPause() {
    if (!animation) return;
    if (animation.playState === 'running') animation.pause();
    else {
      if (animation.playState === 'finished') animation.currentTime = 0;
      animation.play();
    }
    updatePlayButton();
  }
  function totalSpan() { return settings.delay + settings.duration * (isHover() || settings.iterations === 'infinite' ? 1 : Number(settings.iterations)); }
  function updateRuler() {
    const span = totalSpan();
    $('#total-time').textContent = `${span.toFixed(2)} s`;
    $('#ruler').innerHTML = Array.from({length:5},(_,i) => `<span>${(span*i/4).toFixed(span<1?2:1)}s</span>`).join('');
  }
  function updateTimeline() {
    if (animation) {
      const raw = Math.max(0,(animation.currentTime || 0)/1000);
      let time = raw;
      if ((settings.iterations === 'infinite' || isHover()) && raw > settings.delay && !(animation.playState === 'paused' && raw <= totalSpan())) {
        const cycle = Math.floor((raw-settings.delay)/settings.duration);
        const within = (raw-settings.delay)%settings.duration;
        const alternate = isHover() || settings.direction.includes('alternate');
        hoverReturn = alternate && cycle%2 === 1;
        time = settings.delay + (hoverReturn ? settings.duration-within : within);
      }
      const value = Math.min(1000,Math.round(time/totalSpan()*1000));
      if (value !== lastTimelineValue) {
        $('#timeline').value = value;
        $('#timeline').setAttribute('aria-valuetext',`${Math.min(time,totalSpan()).toFixed(2)} seconds of ${totalSpan().toFixed(2)} seconds`);
        $('#playhead').style.left = `${value/10}%`;
        $('#current-time').textContent = Math.min(time,totalSpan()).toFixed(2);
        lastTimelineValue = value;
      }
    }
    requestAnimationFrame(updateTimeline);
  }
  function updateCSS() {
    const name = `sf-${state.preset}`;
    const framesCSS = frames().map(frame => {
      const properties = Object.entries(frame).filter(([key]) => key !== 'offset').map(([key,value]) => `    ${key.replace(/[A-Z]/g,c=>`-${c.toLowerCase()}`)}: ${value};`).join('\n');
      return `  ${round(frame.offset*100)}% {\n${properties}\n  }`;
    }).join('\n');
    const declarations = `  animation: ${name} ${settings.duration}s ${easing()} ${settings.delay}s ${settings.iterations} ${settings.direction} both;`;
    const hover = isHover();
    generatedCSS = `/* STILLFORM Motion · ${currentPreset().name} */\n/* Add class="sf-motion" to your element. */\n\n.sf-motion {\n  --sf-color: ${state.color};\n  --sf-text: ${state.textColor};\n  background-color: var(--sf-color);\n  color: var(--sf-text);${state.object === 'text' ? '\n  background-color: transparent;\n  color: var(--sf-color);' : ''}\n${hover ? '}' : declarations+'\n}'}${hover ? `\n\n.sf-motion:is(:hover, :focus-visible) {\n${declarations}\n}` : ''}\n\n@keyframes ${name} {\n${framesCSS}\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .sf-motion${hover ? ',\n  .sf-motion:is(:hover, :focus-visible)' : ''} {\n    animation: none;\n  }\n}\n`;
    $('#css-output').innerHTML = generatedCSS.split('\n').map(line => {
      const safe = escapeHTML(line);
      if (line.trim().startsWith('/*')) return `<span class="code-comment">${safe}</span>`;
      if (/^\s*[\w-]+:/.test(line)) return safe.replace(/^(\s*)([\w-]+)(:)(.*)/,'$1<span class="code-property">$2</span>$3<span class="code-value">$4</span>');
      if (line.includes('{')) return `<span class="code-selector">${safe}</span>`;
      return safe;
    }).join('\n');
  }
  function selectPreset(id) {
    state.edits[state.preset] = {...settings};
    state.preset = id;
    settings = getSettings();
    renderLibrary();
    renderControls();
    buildAnimation();
    queueSave();
  }
  $('#preset-list').addEventListener('click',e => {
    const favorite = e.target.closest('[data-favorite]');
    if (favorite) {
      const id = favorite.dataset.favorite;
      state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
      renderLibrary(); queueSave(); return;
    }
    const preset = e.target.closest('[data-preset]');
    if (preset) selectPreset(preset.dataset.preset);
  });
  $('#search').addEventListener('input',e => { state.query = e.target.value; renderLibrary(); });
  $('#category').addEventListener('change',e => { state.category = e.target.value; renderLibrary(); });
  function setCollection(favoritesOnly) {
    state.favoritesOnly = favoritesOnly;
    $('#all-tab').classList.toggle('active',!favoritesOnly);
    $('#favorites-tab').classList.toggle('active',favoritesOnly);
    $('#all-tab').setAttribute('aria-pressed',!favoritesOnly);
    $('#favorites-tab').setAttribute('aria-pressed',favoritesOnly);
    renderLibrary();
  }
  $('#all-tab').addEventListener('click',() => setCollection(false));
  $('#favorites-tab').addEventListener('click',() => setCollection(true));
  $('#object-selector').addEventListener('click',e => {
    const button = e.target.closest('[data-object]');
    if (!button) return;
    state.object = button.dataset.object; renderObject(); updateCSS(); queueSave();
  });
  document.querySelectorAll('button[data-background]').forEach(el => el.addEventListener('click',() => { state.background = el.dataset.background; renderBackground(); queueSave(); }));
  $('#background-color').addEventListener('input',e => { state.backgroundColor = e.target.value; state.background = 'custom'; renderBackground(); queueSave(); });
  $('#grid-toggle').addEventListener('click',() => { state.grid = !state.grid; renderBackground(); queueSave(); });

  function changeSetting(key,value) {
    const wasPlaying = animation?.playState === 'running';
    const pausedPosition = animation ? Math.min(1,Math.max(0,Number($('#timeline').value)/1000)) : 0;
    settings[key] = value;
    if (bounds[key]) {
      const range = $(`#${key}`);
      range.max = Math.max(Number(range.max),value);
      range.value = value;
      $(`#${key}-value`).value = value;
      paintRange(range);
    }
    if (key === 'iterations') { $('#iterations').value = value; $('#loop-toggle').setAttribute('aria-pressed',value === 'infinite'); }
    if (key === 'easing' || key === 'bezier') updateEasing();
    buildAnimation(wasPlaying);
    if (!wasPlaying && animation) animation.currentTime = pausedPosition*totalSpan()*1000;
    queueSave();
  }
  document.querySelectorAll('[data-setting]').forEach(el => el.addEventListener(el.type === 'range' ? 'input' : 'change',() => changeSetting(el.dataset.setting,el.type === 'range' ? Number(el.value) : el.value)));
  for (const [key,[min,max]] of Object.entries(bounds)) {
    const el = $(`#${key}-value`);
    el.addEventListener('change',() => { const n = el.value === '' ? settings[key] : Number(el.value); changeSetting(key,Math.max(min,Math.min(max,Number.isFinite(n) ? n : settings[key]))); });
    el.addEventListener('keydown',e => { if (e.key === 'Enter') el.blur(); });
  }
  ['x1','y1','x2','y2'].forEach((name,i) => $(`#bezier-${name}`).addEventListener('change',e => {
    const values = [...settings.bezier];
    const n = Number(e.target.value);
    values[i] = Math.max(i%2?-3:0,Math.min(i%2?3:1,Number.isFinite(n)?n:values[i]));
    e.target.value = values[i];
    changeSetting('bezier',values);
  }));
  $('#reset-settings').addEventListener('click',() => {
    delete state.edits[state.preset]; settings = getSettings(); renderControls(); buildAnimation(); queueSave(); toast(`${currentPreset().name} restored to its defaults`);
  });
  $('#object-color').addEventListener('input',e => { state.color = e.target.value; preview.style.setProperty('--object',state.color); $('#object-color-label').textContent = state.color.toUpperCase(); updateCSS(); queueSave(); });
  $('#text-color').addEventListener('input',e => { state.textColor = e.target.value; preview.style.setProperty('--object-text',state.textColor); $('#text-color-label').textContent = state.textColor.toUpperCase(); updateCSS(); queueSave(); });
  $('#preview-text').addEventListener('input',e => { state.text = e.target.value; renderObject(); queueSave(); });
  $('#play-pause').addEventListener('click',playPause);
  $('#restart').addEventListener('click',() => { animation.currentTime = 0; animation.play(); updatePlayButton(); });
  $('#loop-toggle').addEventListener('click',() => { changeSetting('iterations',settings.iterations === 'infinite' ? '1' : 'infinite'); if (isHover()) toast('Hover effects repeat in the preview to demonstrate the interaction'); });
  $('#playback-speed').addEventListener('change',e => { state.speed = Number(e.target.value); animation.playbackRate = state.speed; queueSave(); });
  $('#timeline').addEventListener('input',e => {
    animation.pause();
    hoverReturn = false;
    animation.currentTime = Number(e.target.value)/1000*totalSpan()*1000;
    updatePlayButton();
  });
  $('#motion-preference').addEventListener('click',() => {
    state.reduced = !state.reduced;
    if (state.reduced) { animation.currentTime = 0; animation.pause(); } else animation.play();
    renderControls(); updatePlayButton(); queueSave();
    toast(state.reduced ? 'Automatic playback paused. Use Play to preview.' : 'Automatic playback enabled');
  });

  async function copyCSS() {
    try { await navigator.clipboard.writeText(generatedCSS); toast('CSS copied. Go make something move.'); }
    catch {
      const textarea = document.createElement('textarea'); textarea.value = generatedCSS; textarea.style.cssText = 'position:fixed;left:-9999px'; document.body.append(textarea); textarea.select();
      const copied = document.execCommand('copy'); textarea.remove();
      toast(copied ? 'CSS copied to clipboard' : 'Select the CSS output and copy it manually');
    }
  }
  function downloadCSS() {
    const url = URL.createObjectURL(new Blob([generatedCSS],{type:'text/css'}));
    const a = document.createElement('a'); a.href = url; a.download = `stillform-${state.preset}.css`; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    toast('Your animation CSS is ready.');
  }
  $('#copy-css').addEventListener('click',copyCSS);
  $('#export-button').addEventListener('click',downloadCSS);
  $('#download-css').addEventListener('click',downloadCSS);
  $('#help-button').addEventListener('click',() => $('#help-dialog').showModal());
  $('#close-help').addEventListener('click',() => $('#help-dialog').close());
  $('#help-dialog').addEventListener('click',e => { if (e.target === $('#help-dialog')) { const rect = e.target.getBoundingClientRect(); if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) e.target.close(); } });
  document.addEventListener('keydown',e => {
    if ($('#help-dialog').open || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return;
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === 'KeyC') { e.preventDefault(); copyCSS(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Space' && !e.target.closest('button')) { e.preventDefault(); playPause(); }
    if (e.key.toLowerCase() === 'r') $('#restart').click();
    if (e.key === '/') { e.preventDefault(); $('#search').focus(); }
  });
  document.addEventListener('visibilitychange',() => { if (document.hidden) persist(); });
  window.addEventListener('pagehide',persist);
  renderLibrary(); renderObject(); renderBackground(); renderControls(); buildAnimation(); updateTimeline();
  if (state.reduced && !saved) toast('Reduced motion is on. Press Play to preview.');
})();
