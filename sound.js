/* ZkrApp - sonidos personalizados (mundo MAIN).
   Haxball carga sus sonidos como archivos (kick, goal, crowd, chat...). Aqui se reconoce cada uno por el
   nombre del archivo y, si el usuario eligio otro sonido para ese evento, se cambia el buffer antes de reproducirse. */
(() => {
  'use strict';
  if (window.__zkrSound) return;
  window.__zkrSound = true;
  const DS = document.documentElement;
  let C = null;
  window.addEventListener('zkr-cfg', (e) => { try { C = JSON.parse(e.detail); } catch (_) {} });

  /* nombre de archivo -> evento de la configuracion */
  const EVENT = (name) => {
    if (/kick/.test(name)) return 'kick';
    if (/bounce|post|wall|net|hit/.test(name)) return 'net';
    if (/crowd/.test(name)) return 'crowd';
    if (/goal/.test(name)) return 'goal';
    if (/chat|msg|message/.test(name)) return 'chat';
    return null;
  };
  const FILE = /(?:^|[\/\\])([a-z0-9_-]+)\.(?:ogg|wav|mp3|m4a|aac|opus)(?:[?#]|$)/i;
  const byLen = new Map(), byAB = new WeakMap(), byBuf = new WeakMap(), seen = {};
  const note = (name) => { if (!(name in seen)) seen[name] = 0; flush(); };
  let flushT = 0;
  function flush() {
    if (flushT) return;
    flushT = setTimeout(() => { flushT = 0; try { DS.dataset.zkrSnd = Object.keys(seen).map((k) => k + '(' + seen[k] + ')').join(', '); } catch (_) {} }, 300);
  }
  const learn = (url, ab) => {
    try {
      const m = FILE.exec(String(url || '')); if (!m || !ab) return;
      const name = m[1].toLowerCase(); byLen.set(ab.byteLength, name); byAB.set(ab, name); note(name);
    } catch (_) {}
  };

  /* 1) ver que archivos se descargan (el listener se pone en open() para ir antes que el del juego) */
  try {
    const xo = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (m, u) {
      try { if (FILE.test(String(u || ''))) this.addEventListener('load', () => { try { if (this.response instanceof ArrayBuffer) learn(u, this.response); } catch (_) {} }); } catch (_) {}
      return xo.apply(this, arguments);
    };
  } catch (_) {}
  try {
    const ra = Response.prototype.arrayBuffer;
    Response.prototype.arrayBuffer = function () {
      const url = this.url;
      return ra.apply(this, arguments).then((ab) => { try { if (FILE.test(String(url || ''))) learn(url, ab); } catch (_) {} return ab; });
    };
  } catch (_) {}

  /* 2) etiquetar los AudioBuffer decodificados */
  try {
    const P = (window.BaseAudioContext || window.AudioContext).prototype, dd = P.decodeAudioData;
    P.decodeAudioData = function (ab, ok, err) {
      let name = null;
      try { name = byAB.get(ab) || byLen.get(ab.byteLength) || null; } catch (_) {}
      const tag = (b) => { try { if (name && b) byBuf.set(b, name); } catch (_) {} return b; };
      const p = dd.call(this, ab, ok ? (b) => ok(tag(b)) : undefined, err);
      return p && p.then ? p.then(tag) : p;
    };
  } catch (_) {}

  /* 3) sustituir el buffer al asignarlo al nodo (propiedad .buffer o constructor) */
  const cache = new Map();
  function replacement(ctx, id, vol) {
    const k = id + '|' + vol + '|' + ctx.sampleRate;
    let b = cache.get(k);
    if (!b) { b = zkrSoundBuffer(ctx, id, vol); cache.set(k, b); }
    return b;
  }
  function swap(ctx, v) {
    if (!v) return v;
    const name = byBuf.get(v);
    const key = name || ('sin-nombre ' + v.duration.toFixed(2) + 's');
    seen[key] = (seen[key] || 0) + 1; flush();
    const ev = name && EVENT(name);
    if (ev && C && C.enabled && C.sounds) {
      const sel = C.sounds[ev];
      if (sel && sel !== 'original') return replacement(ctx, sel, C.sounds.volume);
    }
    return v;
  }
  try {
    const proto = AudioBufferSourceNode.prototype, d = Object.getOwnPropertyDescriptor(proto, 'buffer');
    Object.defineProperty(proto, 'buffer', {
      configurable: true, enumerable: true,
      get() { return d.get.call(this); },
      set(v) { try { v = swap(this.context, v); } catch (_) {} d.set.call(this, v); }
    });
  } catch (_) {}
  try {
    const Orig = window.AudioBufferSourceNode;
    window.AudioBufferSourceNode = function (ctx, opts) {
      try { if (opts && opts.buffer) opts = Object.assign({}, opts, { buffer: swap(ctx, opts.buffer) }); } catch (_) {}
      return Reflect.construct(Orig, [ctx, opts], new.target || window.AudioBufferSourceNode);
    };
    window.AudioBufferSourceNode.prototype = Orig.prototype;
    Object.setPrototypeOf(window.AudioBufferSourceNode, Orig);
  } catch (_) {}
})();
