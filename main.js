/**
 * chatK — AI Chat Plugin for Acode
 * @author  Fikri Wardana (github.com/fikriwardana)
 * @version 1.0.0
 *
 * Fully compatible with older Android WebView (no private class fields,
 * no optional chaining in critical paths, ES5-safe where possible).
 */

(function () {
  'use strict';

  var PLUGIN_ID = 'com.fikriwardana.aichat';

  // ── guard ─────────────────────────────────────────────────────
  if (document.getElementById('chatk-root')) return;

  // ══════════════════════════════════════════════════════════════
  // CSS — inlined, Catppuccin Mocha terminal theme
  // ══════════════════════════════════════════════════════════════
  function injectCSS() {
    if (document.getElementById('chatk-css')) return;
    var s = document.createElement('style');
    s.id = 'chatk-css';
    s.textContent = [
      '@import url("https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@400;500;600&display=swap");',
      '#chatk-root{--bg:#11111b;--panel:#181825;--surface:#1e1e2e;--overlay:#313244;--overlay2:#45475a;--text:#cdd6f4;--sub:#a6adc8;--accent:#cba6f7;--ag:rgba(203,166,247,.12);--red:#f38ba8;--green:#a6e3a1;--yellow:#f9e2af;--border:#313244;--fc:"Fira Code",monospace;--ui:"Inter",system-ui,sans-serif;}',
      '#chatk-root *,#chatk-root *::before,#chatk-root *::after{box-sizing:border-box;margin:0;padding:0;}',

      /* fab */
      '#chatk-fab{position:fixed;bottom:76px;right:14px;width:46px;height:46px;border-radius:50%;background:var(--accent);border:none;color:#11111b;font-size:21px;cursor:pointer;z-index:99998;box-shadow:0 4px 20px rgba(203,166,247,.4);display:flex;align-items:center;justify-content:center;transition:transform .15s,background .15s;}',
      '#chatk-fab:active{transform:scale(.9);}',
      '#chatk-fab.open{background:var(--overlay);box-shadow:none;}',

      /* scrim */
      '#chatk-scrim{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99996;display:none;opacity:0;transition:opacity .2s;}',
      '#chatk-scrim.on{display:block;opacity:1;}',

      /* panel */
      '#chatk-panel{position:fixed;top:0;right:0;bottom:0;width:min(380px,100vw);display:flex;flex-direction:column;background:var(--bg);color:var(--text);font-family:var(--ui);font-size:13px;line-height:1.55;z-index:99997;border-left:1px solid var(--border);box-shadow:-8px 0 40px rgba(0,0,0,.7);transform:translateX(102%);transition:transform .22s cubic-bezier(.4,0,.2,1);}',
      '#chatk-panel.open{transform:translateX(0);}',

      /* header */
      '.ck-header{background:var(--panel);border-bottom:1px solid var(--border);padding:8px 14px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;user-select:none;}',
      '.ck-header-left{display:flex;align-items:center;gap:8px;}',
      '.ck-title{font-family:var(--fc);font-weight:600;font-size:13px;letter-spacing:.04em;color:var(--text);}',
      '.ck-title span{color:var(--overlay2);}',
      '.ck-title i{color:var(--accent);margin-right:4px;}',
      '.ck-hbtns{display:flex;gap:8px;color:var(--sub);}',
      '.ck-ibtn{background:none;border:none;color:inherit;cursor:pointer;font-size:16px;display:flex;align-items:center;padding:3px;border-radius:4px;transition:color .15s;}',
      '.ck-ibtn:hover{color:var(--text);}',
      '.ck-ibtn.danger:hover{color:var(--red);}',

      /* messages */
      '.ck-msgs{flex:1;overflow-y:auto;display:flex;flex-direction:column;}',
      '.ck-msgs::-webkit-scrollbar{width:3px;}',
      '.ck-msgs::-webkit-scrollbar-thumb{background:var(--overlay);border-radius:3px;}',

      /* welcome */
      '.ck-welcome{padding:14px 16px;border-bottom:1px solid rgba(30,30,46,.6);}',
      '.ck-init{font-family:var(--fc);font-size:11px;color:var(--sub);margin-bottom:3px;}',
      '.ck-welcome-msg{color:var(--text);font-size:12.5px;line-height:1.6;margin-top:8px;}',
      '.ck-welcome-msg code{background:var(--overlay);color:var(--accent);font-family:var(--fc);padding:1px 5px;border-radius:3px;font-size:11px;}',

      /* user msg */
      '.ck-user{padding:10px 16px;border-bottom:1px solid rgba(30,30,46,.5);background:rgba(24,24,37,.5);}',
      '.ck-user-row{display:flex;align-items:flex-start;gap:8px;}',
      '.ck-prompt-sym{font-family:var(--fc);color:var(--sub);flex-shrink:0;font-size:13px;}',
      '.ck-user-text{color:var(--text);font-family:var(--fc);white-space:pre-wrap;word-break:break-word;font-size:12.5px;}',

      /* bot msg */
      '.ck-bot{padding:12px 16px;border-bottom:1px solid rgba(30,30,46,.5);border-left:2px solid var(--accent);background:linear-gradient(90deg,var(--ag) 0%,transparent 60%);}',
      '.ck-bot-hdr{display:flex;align-items:center;gap:7px;color:var(--accent);margin-bottom:8px;}',
      '.ck-bot-name{font-weight:600;font-size:12px;letter-spacing:.05em;}',
      '.ck-bot-body{padding-left:22px;color:var(--text);font-size:13px;line-height:1.65;}',
      '.ck-bot-body p{margin-bottom:.45em;}',
      '.ck-bot-body p:last-child{margin-bottom:0;}',
      '.ck-bot-body code{background:var(--overlay);color:var(--yellow);font-family:var(--fc);padding:1px 5px;border-radius:3px;font-size:11.5px;}',
      '.ck-bot-body strong{color:var(--text);font-weight:600;}',
      '.ck-bot-body ul,.ck-bot-body ol{padding-left:1.3em;margin:.3em 0;}',
      '.ck-bot-body li{margin-bottom:.2em;}',
      '.ck-bot-body h1,.ck-bot-body h2,.ck-bot-body h3{color:var(--accent);font-weight:600;margin:.7em 0 .3em;}',
      '.ck-bot-body a{color:var(--accent);text-decoration:underline;}',

      /* streaming cursor */
      '.ck-streaming .ck-bot-body::after{content:"▋";display:inline-block;animation:ck-blink .7s steps(1) infinite;color:var(--accent);}',
      '@keyframes ck-blink{50%{opacity:0}}',

      /* code block */
      '.ck-code{margin:10px 0;border-radius:8px;background:var(--bg);border:1px solid var(--border);overflow:hidden;}',
      '.ck-code-hdr{display:flex;align-items:center;justify-content:space-between;padding:5px 12px;background:var(--panel);border-bottom:1px solid var(--border);}',
      '.ck-code-lang{font-family:var(--fc);font-size:11px;color:var(--sub);}',
      '.ck-code-acts{display:flex;gap:10px;}',
      '.ck-code-btn{background:none;border:none;color:var(--sub);cursor:pointer;font-family:var(--fc);font-size:11px;display:flex;align-items:center;gap:4px;padding:2px 4px;border-radius:3px;transition:color .15s;}',
      '.ck-code-btn:hover{color:var(--accent);}',
      '.ck-code-btn.ins:hover{color:var(--green);}',
      '.ck-code pre{padding:12px 14px;overflow-x:auto;margin:0;font-family:var(--fc);font-size:12px;line-height:1.6;color:#cdd6f4;}',
      '.ck-code pre::-webkit-scrollbar{height:3px;}',
      '.ck-code pre::-webkit-scrollbar-thumb{background:var(--overlay);}',

      /* thinking block */
      '.ck-think{margin:8px 0;border-radius:8px;border:1px solid rgba(203,166,247,.2);background:rgba(203,166,247,.04);overflow:hidden;}',
      '.ck-think-hdr{display:flex;align-items:center;gap:6px;padding:6px 10px;cursor:pointer;user-select:none;font-family:var(--fc);font-size:11px;color:var(--accent);}',
      '.ck-think-hdr:hover{background:rgba(255,255,255,.03);}',
      '.ck-think-arrow{margin-left:auto;font-size:10px;color:var(--sub);transition:transform .15s;}',
      '.ck-think.open .ck-think-arrow{transform:rotate(90deg);}',
      '.ck-think-body{display:none;padding:8px 12px;font-family:var(--fc);font-size:11px;color:var(--sub);white-space:pre-wrap;word-break:break-word;max-height:180px;overflow-y:auto;border-top:1px solid rgba(203,166,247,.15);}',
      '.ck-think.open .ck-think-body{display:block;}',

      /* loading */
      '.ck-loading{padding:12px 16px;border-bottom:1px solid rgba(30,30,46,.5);border-left:2px solid var(--accent);background:linear-gradient(90deg,var(--ag) 0%,transparent 60%);}',
      '.ck-loading-row{display:flex;align-items:center;gap:8px;color:var(--accent);opacity:.75;font-family:var(--fc);font-size:12px;}',
      '.ck-loading-txt::after{content:"|";animation:ck-blink 1s step-end infinite;color:var(--accent);font-weight:bold;}',

      /* error */
      '.ck-err{margin:6px 16px;padding:8px 12px;border-radius:6px;background:rgba(243,139,168,.1);border:1px solid rgba(243,139,168,.25);color:var(--red);font-size:12px;font-family:var(--fc);}',

      /* quick chips */
      '.ck-chips{background:var(--panel);border-top:1px solid var(--border);padding:7px 10px;flex-shrink:0;}',
      '.ck-chips-scroll{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px;}',
      '.ck-chips-scroll::-webkit-scrollbar{display:none;}',
      '.ck-chip{white-space:nowrap;background:var(--overlay);color:var(--text);border:1px solid transparent;border-radius:6px;padding:5px 10px;font-size:11.5px;cursor:pointer;display:flex;align-items:center;gap:5px;transition:background .15s,border-color .15s;flex-shrink:0;}',
      '.ck-chip:hover{background:var(--overlay2);}',
      '.ck-chip.c-explain:hover{border-color:rgba(203,166,247,.4);}',
      '.ck-chip.c-fix:hover{border-color:rgba(243,139,168,.4);}',
      '.ck-chip.c-opt:hover{border-color:rgba(166,227,161,.4);}',
      '.ck-chip.c-ref:hover{border-color:rgba(249,226,175,.4);}',
      '.ck-chip i{font-size:13px;}',
      '.ck-chip.c-explain i{color:var(--accent);}',
      '.ck-chip.c-fix i{color:var(--red);}',
      '.ck-chip.c-opt i{color:var(--green);}',
      '.ck-chip.c-ref i{color:var(--yellow);}',

      /* ctx bar */
      '.ck-ctx{display:none;margin:0 10px 6px;background:rgba(203,166,247,.12);border-radius:5px;color:var(--accent);font-size:11px;font-family:var(--fc);padding:3px 9px;}',

      /* footer */
      '.ck-footer{background:var(--panel);border-top:1px solid var(--border);padding:9px 12px;flex-shrink:0;}',
      '.ck-input-wrap{display:flex;align-items:flex-end;gap:8px;background:var(--surface);border-radius:8px;border:1px solid var(--border);padding:6px 8px;transition:border-color .15s;}',
      '.ck-input-wrap:focus-within{border-color:var(--accent);}',
      '.ck-sym{font-family:var(--fc);font-weight:700;color:var(--accent);font-size:14px;padding-bottom:5px;flex-shrink:0;user-select:none;}',
      '.ck-ta{flex:1;background:transparent;border:none;outline:none;color:var(--text);font-family:var(--fc);font-size:12.5px;line-height:1.55;resize:none;min-height:24px;max-height:140px;padding:4px 0;}',
      '.ck-ta::placeholder{color:var(--overlay2);}',
      '.ck-send{width:32px;height:32px;border-radius:6px;background:var(--accent);border:none;color:#11111b;font-size:15px;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:opacity .15s,transform .1s;}',
      '.ck-send:hover{opacity:.88;}',
      '.ck-send:active{transform:scale(.92);}',
      '.ck-send:disabled{opacity:.4;cursor:not-allowed;}',

      /* settings */
      '.ck-settings-overlay{position:absolute;inset:0;background:rgba(0,0,0,.7);z-index:10;display:flex;align-items:flex-start;justify-content:center;padding:14px 10px;overflow-y:auto;}',
      '.ck-settings-box{background:var(--panel);border:1px solid var(--border);border-radius:8px;width:100%;max-width:360px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.6);}',
      '.ck-settings-hdr{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:var(--surface);border-bottom:1px solid var(--border);font-family:var(--fc);font-weight:600;font-size:13px;color:var(--accent);}',
      '.ck-settings-body{padding:8px 14px 12px;display:flex;flex-direction:column;max-height:62vh;overflow-y:auto;}',
      '.ck-settings-body::-webkit-scrollbar{width:3px;}',
      '.ck-settings-body::-webkit-scrollbar-thumb{background:var(--overlay);}',
      '.ck-field{border-bottom:1px solid var(--border);padding:7px 0;}',
      '.ck-field:last-child{border-bottom:none;}',
      '.ck-label{display:block;font-family:var(--fc);font-size:10px;color:var(--sub);text-transform:uppercase;letter-spacing:.08em;margin-bottom:5px;}',
      '.ck-input,.ck-select,.ck-textarea{width:100%;background:var(--surface);border:1px solid var(--border);border-radius:5px;color:var(--text);font-family:var(--fc);font-size:12px;padding:6px 9px;outline:none;transition:border-color .15s;}',
      '.ck-input:focus,.ck-select:focus,.ck-textarea:focus{border-color:var(--accent);}',
      '.ck-textarea{resize:vertical;min-height:56px;}',
      '.ck-slider-row{display:flex;align-items:center;gap:10px;}',
      '.ck-slider-row input[type=range]{flex:1;accent-color:var(--accent);cursor:pointer;}',
      '.ck-slider-row span{font-family:var(--fc);font-size:12px;color:var(--text);min-width:2.5ch;}',
      '.ck-toggle{display:inline-flex;align-items:center;gap:10px;cursor:pointer;}',
      '.ck-toggle input[type=checkbox]{display:none;}',
      '.ck-track{width:38px;height:20px;background:var(--overlay);border-radius:20px;position:relative;transition:background .2s;border:1px solid var(--border);}',
      '.ck-track::after{content:"";width:12px;height:12px;background:var(--sub);border-radius:50%;position:absolute;top:3px;left:3px;transition:transform .2s,background .2s;}',
      '.ck-toggle input:checked + .ck-track{background:var(--accent);border-color:var(--accent);}',
      '.ck-toggle input:checked + .ck-track::after{background:#11111b;transform:translateX(18px);}',
      '.ck-save-btn{width:100%;background:var(--accent);border:none;color:#11111b;font-family:var(--fc);font-weight:600;font-size:13px;padding:11px;cursor:pointer;transition:opacity .15s;border-top:1px solid var(--border);}',
      '.ck-save-btn:hover{opacity:.88;}'
    ].join('');
    document.head.appendChild(s);
  }

  // ══════════════════════════════════════════════════════════════
  // COPY HELPER — WebView-safe (HTTP context, no clipboard API)
  // ══════════════════════════════════════════════════════════════
  function copyToClipboard(text) {
    // Try modern API first (works on HTTPS)
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text)
        .then(function () { return true; })
        .catch(function () { return execCopy(text); });
    }
    return Promise.resolve(execCopy(text));
  }

  function execCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;pointer-events:none;';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  // ══════════════════════════════════════════════════════════════
  // STORAGE HELPERS
  // ══════════════════════════════════════════════════════════════
  var XOR_KEY = 'chatKFW_v1';

  function xorEnc(text) {
    if (!text) return '';
    var r = '';
    for (var i = 0; i < text.length; i++) {
      r += (text.charCodeAt(i) ^ XOR_KEY.charCodeAt(i % XOR_KEY.length)).toString(16).padStart(2, '0');
    }
    return r;
  }

  function xorDec(hex) {
    if (!hex) return '';
    try {
      var r = '';
      for (var i = 0; i < hex.length; i += 2) {
        r += String.fromCharCode(parseInt(hex.substring(i, i + 2), 16) ^ XOR_KEY.charCodeAt((i / 2) % XOR_KEY.length));
      }
      return r;
    } catch (e) { return ''; }
  }

  function lsSet(key, val) {
    try { localStorage.setItem(key, typeof val === 'string' ? val : JSON.stringify(val)); } catch (e) {}
  }

  function lsGet(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      if (v === null) return fallback !== undefined ? fallback : null;
      try { return JSON.parse(v); } catch (e) { return v; }
    } catch (e) { return fallback !== undefined ? fallback : null; }
  }

  function lsSetRaw(key, val) {
    try { localStorage.setItem(key, val || ''); } catch (e) {}
  }

  function lsGetRaw(key) {
    try { return localStorage.getItem(key) || ''; } catch (e) { return ''; }
  }

  // ══════════════════════════════════════════════════════════════
  // PROVIDERS
  // ══════════════════════════════════════════════════════════════

  // ── shared SSE parser ────────────────────────────────────────
  function parseSSE(response, onChunk, onReasoning) {
    var reader = response.body.getReader();
    var decoder = new TextDecoder();
    var buffer = '';
    var full = '';
    var think = '';

    function pump() {
      return reader.read().then(function (result) {
        if (result.done) return { content: full, reasoning: think };
        buffer += decoder.decode(result.value, { stream: true });
        var lines = buffer.split('\n');
        buffer = lines.pop();
        for (var i = 0; i < lines.length; i++) {
          var line = lines[i];
          if (!line.startsWith('data: ')) continue;
          var raw = line.slice(6).trim();
          if (raw === '[DONE]') return { content: full, reasoning: think };
          try {
            var json = JSON.parse(raw);
            var delta = json.choices && json.choices[0] && json.choices[0].delta;
            if (!delta) continue;
            if (delta.reasoning_content && onReasoning) {
              think += delta.reasoning_content;
              onReasoning(delta.reasoning_content);
            }
            if (delta.content) {
              full += delta.content;
              onChunk(delta.content);
            }
          } catch (e) {}
        }
        return pump();
      });
    }
    return pump();
  }

  // ── OpenRouter ───────────────────────────────────────────────
  function OpenRouterProvider(cfg) {
    this.cfg = Object.assign({ baseUrl: 'https://openrouter.ai/api/v1', apiKey: '', model: 'meta-llama/llama-4-scout:free', temperature: 0.7, maxTokens: 4096, stream: true }, cfg);
    this.controller = null;
  }
  OpenRouterProvider.CACHE_KEY = 'or_free_models';
  OpenRouterProvider.TIME_KEY  = 'or_free_time';
  OpenRouterProvider.TTL       = 86400000;

  OpenRouterProvider.prototype.sendMessage = function (msgs, onChunk, onReasoning) {
    var self = this;
    self.controller = new AbortController();
    return fetch(self.cfg.baseUrl + '/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + self.cfg.apiKey, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://acode.app', 'X-Title': 'chatK' },
      body: JSON.stringify({ model: self.cfg.model, messages: msgs, temperature: self.cfg.temperature, max_tokens: self.cfg.maxTokens, stream: self.cfg.stream, transforms: ['middle-out'] }),
      signal: self.controller.signal
    }).then(function (res) {
      if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) { throw new Error('OpenRouter: ' + (j.error && j.error.message ? j.error.message : 'HTTP ' + res.status)); });
      if (self.cfg.stream && onChunk) return parseSSE(res, onChunk, onReasoning);
      return res.json().then(function (d) { return { content: (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '', reasoning: '' }; });
    });
  };

  OpenRouterProvider.prototype.getModels = function () {
    var self = this;
    var cached = lsGetRaw(OpenRouterProvider.CACHE_KEY);
    var cacheTime = parseInt(lsGetRaw(OpenRouterProvider.TIME_KEY) || '0');
    if (cached && (Date.now() - cacheTime) < OpenRouterProvider.TTL) {
      try { return Promise.resolve(JSON.parse(cached)); } catch (e) {}
    }
    return fetch('https://openrouter.ai/api/v1/models', { headers: { 'Authorization': 'Bearer ' + self.cfg.apiKey } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var free = (d.data || [])
          .filter(function (m) { return Number(m.pricing && m.pricing.prompt) === 0 && Number(m.pricing && m.pricing.completion) === 0; })
          .map(function (m) { return { id: m.id, name: (m.name || m.id) + ' (Free)' }; })
          .sort(function (a, b) { return a.name.localeCompare(b.name); });
        var pri = ['meta-llama/llama-4-scout:free', 'deepseek/deepseek-chat:free', 'qwen/qwen-3-235b-a22b:free', 'moonshotai/kimi-k2.5:free'];
        var priSet = {};
        pri.forEach(function (x) { priSet[x] = true; });
        var sorted = free.filter(function (m) { return priSet[m.id]; }).concat(free.filter(function (m) { return !priSet[m.id]; }));
        lsSetRaw(OpenRouterProvider.CACHE_KEY, JSON.stringify(sorted));
        lsSetRaw(OpenRouterProvider.TIME_KEY, String(Date.now()));
        return sorted;
      });
  };

  OpenRouterProvider.prototype.abort = function () { if (this.controller) this.controller.abort(); };

  // ── NVIDIA NIM ───────────────────────────────────────────────
  function NvidiaProvider(cfg) {
    this.cfg = Object.assign({ baseUrl: 'https://integrate.api.nvidia.com/v1', apiKey: '', model: 'meta/llama-3.1-70b-instruct', temperature: 0.7, maxTokens: 2048, stream: true }, cfg);
    this.controller = null;
  }

  NvidiaProvider.prototype.sendMessage = function (msgs, onChunk, onReasoning) {
    var self = this;
    self.controller = new AbortController();
    // Convert system messages to user prefix (some NVIDIA models reject system role)
    var safeMsgs = [];
    var sysParts = [];
    msgs.forEach(function (m) { if (m.role === 'system') sysParts.push(m.content); else safeMsgs.push(m); });
    if (sysParts.length && safeMsgs.length && safeMsgs[0].role === 'user') {
      safeMsgs[0] = { role: 'user', content: '[System: ' + sysParts.join('\n') + ']\n\n' + safeMsgs[0].content };
    }
    return fetch(self.cfg.baseUrl + '/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + self.cfg.apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: self.cfg.model, messages: safeMsgs, temperature: self.cfg.temperature, max_tokens: self.cfg.maxTokens, stream: self.cfg.stream }),
      signal: self.controller.signal
    }).then(function (res) {
      if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) { throw new Error('NVIDIA: ' + (j.detail || j.message || 'HTTP ' + res.status)); });
      if (self.cfg.stream && onChunk) return parseSSE(res, onChunk, onReasoning);
      return res.json().then(function (d) {
        var msg = (d.choices && d.choices[0] && d.choices[0].message) || {};
        return { content: msg.content || '', reasoning: msg.reasoning_content || '' };
      });
    });
  };

  NvidiaProvider.prototype.getModels = function () {
    return Promise.resolve([
      { id: 'meta/llama-3.1-70b-instruct',       name: 'Llama 3.1 70B Instruct' },
      { id: 'meta/llama-3.1-8b-instruct',         name: 'Llama 3.1 8B Instruct (Fast)' },
      { id: 'meta/llama-3.3-70b-instruct',        name: 'Llama 3.3 70B Instruct' },
      { id: 'mistralai/mistral-7b-instruct-v0.3', name: 'Mistral 7B Instruct' },
      { id: 'mistralai/mixtral-8x7b-instruct',    name: 'Mixtral 8x7B Instruct' },
      { id: 'google/gemma-2-9b-it',               name: 'Gemma 2 9B IT' },
      { id: 'deepseek-ai/deepseek-r1',            name: 'DeepSeek R1 (Reasoning)' }
    ]);
  };

  NvidiaProvider.prototype.abort = function () { if (this.controller) this.controller.abort(); };

  // ── Groq ─────────────────────────────────────────────────────
  var groqTimestamps = [];

  function GroqProvider(cfg) {
    this.cfg = Object.assign({ baseUrl: 'https://api.groq.com/openai/v1', apiKey: '', model: 'llama-3.3-70b-versatile', temperature: 0.7, maxTokens: 8192, stream: true }, cfg);
    this.controller = null;
  }

  GroqProvider.prototype.sendMessage = function (msgs, onChunk, onReasoning) {
    var self = this;
    var now = Date.now();
    groqTimestamps = groqTimestamps.filter(function (t) { return now - t < 60000; });
    if (groqTimestamps.length >= 20) throw new Error('Groq: rate limit (20 req/min). Wait a moment.');
    groqTimestamps.push(now);
    self.controller = new AbortController();
    return fetch(self.cfg.baseUrl + '/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + self.cfg.apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: self.cfg.model, messages: msgs, temperature: self.cfg.temperature, max_tokens: self.cfg.maxTokens, stream: self.cfg.stream }),
      signal: self.controller.signal
    }).then(function (res) {
      if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) {
        var m = res.status === 429 ? 'Rate limit (20/min). Wait a moment.' : (j.error && j.error.message ? j.error.message : 'HTTP ' + res.status);
        throw new Error('Groq: ' + m);
      });
      if (self.cfg.stream && onChunk) return parseSSE(res, onChunk, null);
      return res.json().then(function (d) { return { content: (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '', reasoning: '' }; });
    });
  };

  GroqProvider.prototype.getModels = function () {
    return Promise.resolve([
      { id: 'llama-3.3-70b-versatile', name: 'Llama 3.3 70B Versatile' },
      { id: 'llama-3.1-8b-instant',    name: 'Llama 3.1 8B Instant (Fast)' },
      { id: 'llama3-70b-8192',         name: 'Llama 3 70B' },
      { id: 'mixtral-8x7b-32768',      name: 'Mixtral 8x7B' },
      { id: 'gemma2-9b-it',            name: 'Gemma 2 9B' }
    ]);
  };

  GroqProvider.prototype.abort = function () { if (this.controller) this.controller.abort(); };

  // ── Ollama ───────────────────────────────────────────────────
  function OllamaProvider(cfg) {
    var base = (cfg.customBaseUrl || 'http://localhost:11434').replace(/\/$/, '');
    this.cfg = Object.assign({ baseUrl: base, model: 'llama3', temperature: 0.7, stream: true }, cfg);
    this.controller = null;
  }

  OllamaProvider.prototype.sendMessage = function (msgs, onChunk, onReasoning) {
    var self = this;
    self.controller = new AbortController();
    return fetch(self.cfg.baseUrl + '/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: self.cfg.model, messages: msgs, stream: self.cfg.stream, options: { temperature: self.cfg.temperature } }),
      signal: self.controller.signal
    }).then(function (res) {
      if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) { throw new Error('Ollama: ' + (j.error || 'HTTP ' + res.status)); });
      if (self.cfg.stream && onChunk) {
        var reader = res.body.getReader();
        var decoder = new TextDecoder();
        var buffer = '';
        var full = '';
        function pump() {
          return reader.read().then(function (r) {
            if (r.done) return { content: full, reasoning: '' };
            buffer += decoder.decode(r.value, { stream: true });
            var lines = buffer.split('\n');
            buffer = lines.pop();
            for (var i = 0; i < lines.length; i++) {
              var t = lines[i].trim();
              if (!t) continue;
              try {
                var j = JSON.parse(t);
                if (j.message && j.message.content) { full += j.message.content; onChunk(j.message.content); }
                if (j.done === true) return { content: full, reasoning: '' };
              } catch (e) {}
            }
            return pump();
          });
        }
        return pump();
      }
      return res.json().then(function (d) { return { content: (d.message && d.message.content) || '', reasoning: '' }; });
    });
  };

  OllamaProvider.prototype.getModels = function () {
    var self = this;
    return fetch(self.cfg.baseUrl + '/api/tags')
      .then(function (r) { return r.json(); })
      .then(function (d) {
        return (d.models || []).map(function (m) {
          var gb = m.size ? (m.size / 1e9).toFixed(1) + 'GB' : '?';
          return { id: m.name, name: m.name + ' (' + gb + ')' };
        });
      });
  };

  OllamaProvider.prototype.abort = function () { if (this.controller) this.controller.abort(); };

  // ── DeepSeek ─────────────────────────────────────────────────
  function DeepSeekProvider(cfg) {
    this.cfg = Object.assign({ baseUrl: 'https://api.deepseek.com', apiKey: '', model: 'deepseek-chat', temperature: 0.7, maxTokens: 8192, stream: true }, cfg);
    this.controller = null;
  }

  DeepSeekProvider.prototype.sendMessage = function (msgs, onChunk, onReasoning) {
    var self = this;
    self.controller = new AbortController();
    var isR1 = /(-r1$|deepseek-r1)/i.test(self.cfg.model) || self.cfg.model.indexOf('reasoner') !== -1;
    return fetch(self.cfg.baseUrl + '/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + self.cfg.apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: self.cfg.model, messages: msgs, temperature: isR1 ? 1 : self.cfg.temperature, max_tokens: self.cfg.maxTokens, stream: self.cfg.stream }),
      signal: self.controller.signal
    }).then(function (res) {
      if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) { throw new Error('DeepSeek: ' + (j.error && j.error.message ? j.error.message : 'HTTP ' + res.status)); });
      if (self.cfg.stream && onChunk) return parseSSE(res, onChunk, onReasoning);
      return res.json().then(function (d) {
        var msg = (d.choices && d.choices[0] && d.choices[0].message) || {};
        return { content: msg.content || '', reasoning: msg.reasoning_content || '' };
      });
    });
  };

  DeepSeekProvider.prototype.getModels = function () {
    return Promise.resolve([
      { id: 'deepseek-chat',     name: 'DeepSeek Chat (V3)' },
      { id: 'deepseek-reasoner', name: 'DeepSeek Reasoner (R1)' }
    ]);
  };

  DeepSeekProvider.prototype.abort = function () { if (this.controller) this.controller.abort(); };

  // ── Gemini ───────────────────────────────────────────────────
  var GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

  function GeminiProvider(cfg) {
    this.cfg = Object.assign({ apiKey: '', model: 'gemini-2.0-flash', temperature: 0.7, maxTokens: 8192, stream: true }, cfg);
    this.controller = null;
  }

  GeminiProvider.prototype.sendMessage = function (msgs, onChunk, onReasoning) {
    var self = this;
    self.controller = new AbortController();
    var sysMsgs = msgs.filter(function (m) { return m.role === 'system'; });
    var chatMsgs = msgs.filter(function (m) { return m.role !== 'system'; });
    var contents = [];
    chatMsgs.forEach(function (m) {
      var role = m.role === 'assistant' ? 'model' : 'user';
      var last = contents[contents.length - 1];
      if (last && last.role === role) { last.parts.push({ text: m.content }); }
      else { contents.push({ role: role, parts: [{ text: m.content }] }); }
    });
    var payload = { contents: contents, generationConfig: { temperature: self.cfg.temperature, maxOutputTokens: self.cfg.maxTokens } };
    if (sysMsgs.length) payload.systemInstruction = { parts: [{ text: sysMsgs.map(function (m) { return m.content; }).join('\n') }] };
    var ep = self.cfg.stream ? 'streamGenerateContent' : 'generateContent';
    var url = GEMINI_BASE + '/' + self.cfg.model + ':' + ep + '?key=' + self.cfg.apiKey;
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: self.controller.signal })
      .then(function (res) {
        if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) { throw new Error('Gemini: ' + ((j.error && j.error.message) || 'HTTP ' + res.status)); });
        if (self.cfg.stream && onChunk) {
          var reader = res.body.getReader();
          var decoder = new TextDecoder();
          var buffer = '';
          var full = '';
          function pump() {
            return reader.read().then(function (r) {
              if (r.done) return { content: full, reasoning: '' };
              buffer += decoder.decode(r.value, { stream: true });
              // Extract complete JSON objects
              var depth = 0, inStr = false, esc = false, start = -1;
              var i = 0;
              while (i < buffer.length) {
                var ch = buffer[i];
                if (esc) { esc = false; i++; continue; }
                if (ch === '\\' && inStr) { esc = true; i++; continue; }
                if (ch === '"') { inStr = !inStr; i++; continue; }
                if (inStr) { i++; continue; }
                if (ch === '{') { if (depth === 0) start = i; depth++; }
                else if (ch === '}') {
                  depth--;
                  if (depth === 0 && start >= 0) {
                    try {
                      var obj = JSON.parse(buffer.slice(start, i + 1));
                      var t = obj.candidates && obj.candidates[0] && obj.candidates[0].content && obj.candidates[0].content.parts && obj.candidates[0].content.parts[0] && obj.candidates[0].content.parts[0].text;
                      if (t) { full += t; onChunk(t); }
                    } catch (e) {}
                    buffer = buffer.slice(i + 1);
                    i = -1; start = -1;
                  }
                }
                i++;
              }
              return pump();
            });
          }
          return pump();
        }
        return res.json().then(function (d) {
          var t = d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts && d.candidates[0].content.parts[0] && d.candidates[0].content.parts[0].text;
          return { content: t || '', reasoning: '' };
        });
      });
  };

  GeminiProvider.prototype.getModels = function () {
    return Promise.resolve([
      { id: 'gemini-2.0-flash',       name: 'Gemini 2.0 Flash (Free · 60rpm)' },
      { id: 'gemini-2.0-flash-lite',   name: 'Gemini 2.0 Flash Lite (Free)' },
      { id: 'gemini-1.5-flash',        name: 'Gemini 1.5 Flash (Free)' },
      { id: 'gemini-2.5-pro-preview',  name: 'Gemini 2.5 Pro (Paid)' }
    ]);
  };

  GeminiProvider.prototype.abort = function () { if (this.controller) this.controller.abort(); };

  // ── Custom ───────────────────────────────────────────────────
  function CustomProvider(cfg) {
    var base = (cfg.customBaseUrl || 'http://localhost:1234/v1').replace(/\/+$/, '');
    this.cfg = Object.assign({ baseUrl: base, apiKey: 'no-key', model: '', temperature: 0.7, maxTokens: 4096, stream: true }, cfg);
    this.controller = null;
  }

  CustomProvider.prototype.sendMessage = function (msgs, onChunk, onReasoning) {
    var self = this;
    self.controller = new AbortController();
    var payload = { messages: msgs, temperature: self.cfg.temperature, max_tokens: self.cfg.maxTokens, stream: self.cfg.stream };
    if (self.cfg.model) payload.model = self.cfg.model;
    return fetch(self.cfg.baseUrl + '/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + self.cfg.apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: self.controller.signal
    }).then(function (res) {
      if (!res.ok) return res.json().catch(function () { return {}; }).then(function (j) { throw new Error('Custom: ' + ((j.error && j.error.message) || 'HTTP ' + res.status)); });
      if (self.cfg.stream && onChunk) return parseSSE(res, onChunk, onReasoning);
      return res.json().then(function (d) {
        var msg = (d.choices && d.choices[0] && d.choices[0].message) || {};
        return { content: msg.content || '', reasoning: msg.reasoning_content || '' };
      });
    });
  };

  CustomProvider.prototype.getModels = function () {
    var self = this;
    return fetch(self.cfg.baseUrl + '/models', { headers: { 'Authorization': 'Bearer ' + self.cfg.apiKey } })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var list = d.data || d.models || [];
        return list.length ? list.map(function (m) { return { id: m.id || m.name, name: m.id || m.name }; })
          : [{ id: '', name: 'Enter model ID manually' }];
      })
      .catch(function () { return [{ id: '', name: 'Enter model ID manually' }]; });
  };

  CustomProvider.prototype.abort = function () { if (this.controller) this.controller.abort(); };

  // ══════════════════════════════════════════════════════════════
  // PROVIDER REGISTRY
  // ══════════════════════════════════════════════════════════════
  var PROVIDER_CLASSES = {
    openrouter: OpenRouterProvider,
    nvidia:     NvidiaProvider,
    groq:       GroqProvider,
    ollama:     OllamaProvider,
    deepseek:   DeepSeekProvider,
    gemini:     GeminiProvider,
    custom:     CustomProvider
  };

  var PROVIDER_META = {
    openrouter: { name: 'OpenRouter (Free)',      fetchModels: true,  needsBase: false, defaultModel: 'meta-llama/llama-4-scout:free' },
    nvidia:     { name: 'NVIDIA NIM',             fetchModels: true,  needsBase: false, defaultModel: 'meta/llama-3.1-70b-instruct' },
    groq:       { name: 'Groq (Free)',            fetchModels: true,  needsBase: false, defaultModel: 'llama-3.3-70b-versatile' },
    ollama:     { name: 'Ollama (Local)',          fetchModels: true,  needsBase: true,  defaultModel: 'llama3' },
    deepseek:   { name: 'DeepSeek Direct',        fetchModels: true,  needsBase: false, defaultModel: 'deepseek-chat' },
    gemini:     { name: 'Gemini (Free)',           fetchModels: true,  needsBase: false, defaultModel: 'gemini-2.0-flash' },
    custom:     { name: 'Custom (OpenAI-compat)',  fetchModels: false, needsBase: true,  defaultModel: '' }
  };

  var DEFAULTS = {
    provider:     'openrouter',
    model:        'meta-llama/llama-4-scout:free',
    customBaseUrl:'',
    temperature:  0.7,
    stream:       true,
    systemPrompt: 'You are a helpful AI coding assistant inside Acode mobile code editor. Be concise and clear.',
    maxHistory:   20
  };

  // ══════════════════════════════════════════════════════════════
  // SETTINGS MANAGER
  // ══════════════════════════════════════════════════════════════
  var SETTINGS_KEY = PLUGIN_ID + '_settings';

  function loadSettings() {
    var saved = lsGet(SETTINGS_KEY, {});
    return Object.assign({}, DEFAULTS, saved);
  }

  function saveSettings(updates) {
    var current = loadSettings();
    if (updates.apiKey !== undefined) {
      lsSetRaw('ak_' + (updates.provider || current.provider), xorEnc(updates.apiKey));
      delete updates.apiKey;
    }
    var next = Object.assign({}, current, updates);
    lsSet(SETTINGS_KEY, next);
    return next;
  }

  function getApiKey(provider) {
    return xorDec(lsGetRaw('ak_' + provider));
  }

  // ══════════════════════════════════════════════════════════════
  // CONVERSATION MANAGER
  // ══════════════════════════════════════════════════════════════
  var CONV_KEY = PLUGIN_ID + '_conv';
  var convId = 'c' + Date.now();
  var history = [];

  function convAdd(role, content) {
    history.push({ role: role, content: content });
    convPrune();
    convSave();
  }

  function convGetMsgs(systemPrompt) {
    var msgs = [];
    if (systemPrompt) msgs.push({ role: 'system', content: systemPrompt });
    history.forEach(function (m) { msgs.push(m); });
    return msgs;
  }

  function convSetLastAssistant(content) {
    for (var i = history.length - 1; i >= 0; i--) {
      if (history[i].role === 'assistant') { history[i].content = content; convSave(); return; }
    }
  }

  function convClear() { history = []; convId = 'c' + Date.now(); convSave(); }

  function convPrune() {
    var max = loadSettings().maxHistory;
    if (history.length > max * 2) {
      history = history.slice(history.length - max * 2);
    }
  }

  function convSave() {
    try {
      var data = lsGet(CONV_KEY, {});
      data[convId] = { h: history, t: Date.now() };
      var keys = Object.keys(data).sort(function (a, b) { return (data[b].t || 0) - (data[a].t || 0); });
      keys.slice(5).forEach(function (k) { delete data[k]; });
      lsSet(CONV_KEY, data);
    } catch (e) {}
  }

  // ══════════════════════════════════════════════════════════════
  // DOM HELPERS
  // ══════════════════════════════════════════════════════════════
  function el(tag, className) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    return e;
  }

  function escHtml(s) {
    return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, ms);
    };
  }

  // ══════════════════════════════════════════════════════════════
  // UI COMPONENTS
  // ══════════════════════════════════════════════════════════════

  function makeThinkBlock() {
    var wrap = el('div', 'ck-think');
    var hdr  = el('div', 'ck-think-hdr');
    hdr.innerHTML = '<i class="ph ph-brain"></i><span>Thinking...</span><span class="ck-think-arrow">▶</span>';
    var body = el('pre', 'ck-think-body');
    hdr.addEventListener('click', function () { wrap.classList.toggle('open'); });
    wrap.appendChild(hdr);
    wrap.appendChild(body);
    var text = '';
    return {
      el: wrap,
      append: function (chunk) { text += chunk; body.textContent = text; },
      finalize: function () {
        var secs = Math.ceil(text.length / 200);
        hdr.querySelector('span:nth-child(2)').textContent = 'Thought for ~' + secs + 's';
      }
    };
  }

  function makeCodeBlock(code, lang, onInsert) {
    var wrap = el('div', 'ck-code');
    var hdr  = el('div', 'ck-code-hdr');
    var langEl = el('span', 'ck-code-lang');
    langEl.textContent = lang || 'text';
    var acts = el('div', 'ck-code-acts');

    var copyBtn = el('button', 'ck-code-btn');
    copyBtn.innerHTML = '<i class="ph ph-copy"></i> Copy';
    copyBtn.addEventListener('click', function () {
      copyToClipboard(code).then(function (ok) {
        copyBtn.innerHTML = ok ? '<i class="ph ph-check"></i> Copied' : '<i class="ph ph-warning-circle"></i> Failed';
        setTimeout(function () { copyBtn.innerHTML = '<i class="ph ph-copy"></i> Copy'; }, 2000);
      });
    });

    var insBtn = el('button', 'ck-code-btn ins');
    insBtn.innerHTML = '<i class="ph ph-download-simple"></i> Insert';
    insBtn.addEventListener('click', function () { if (onInsert) onInsert(code); });

    acts.appendChild(copyBtn);
    acts.appendChild(insBtn);
    hdr.appendChild(langEl);
    hdr.appendChild(acts);

    var pre  = el('pre');
    var code_el = el('code');
    if (lang && window.hljs) {
      try { code_el.innerHTML = window.hljs.highlight(code, { language: lang, ignoreIllegals: true }).value; }
      catch (e) { code_el.textContent = code; }
    } else {
      code_el.textContent = code;
    }
    pre.appendChild(code_el);
    wrap.appendChild(hdr);
    wrap.appendChild(pre);
    return wrap;
  }

  function renderContent(text, onInsert) {
    var frag = document.createDocumentFragment();
    if (!text) return frag;

    // Use marked if available
    if (window.marked) {
      try {
        var wrapper = el('div');
        wrapper.innerHTML = window.marked.parse(text);
        wrapper.querySelectorAll('pre > code').forEach(function (cel) {
          var langClass = cel.className || '';
          var lang = (langClass.match(/language-(\w+)/) || [])[1] || '';
          var pre = cel.parentNode;
          pre.parentNode.replaceChild(makeCodeBlock(cel.textContent, lang, onInsert), pre);
        });
        frag.appendChild(wrapper);
        return frag;
      } catch (e) {}
    }

    // Fallback: manual code fence parser
    var parts = text.split('```');
    parts.forEach(function (part, i) {
      if (i % 2 === 1) {
        var lines = part.split('\n');
        var lang = lines.shift().trim();
        frag.appendChild(makeCodeBlock(lines.join('\n'), lang, onInsert));
      } else if (part.trim()) {
        var p = el('p');
        p.innerHTML = escHtml(part).replace(/\n/g, '<br>');
        frag.appendChild(p);
      }
    });
    return frag;
  }

  // ══════════════════════════════════════════════════════════════
  // CHAT RENDERER
  // ══════════════════════════════════════════════════════════════
  var msgEls = [];
  var MSG_LIMIT = 30;
  var msgsContainer;
  var onInsertCode;

  function initRenderer(container, insertFn) {
    msgsContainer = container;
    onInsertCode = insertFn;
  }

  function scrollBottom() {
    if (msgsContainer) msgsContainer.scrollTop = msgsContainer.scrollHeight;
  }

  function trimMsgs() {
    if (msgEls.length > MSG_LIMIT) {
      var remove = msgEls.splice(0, msgEls.length - MSG_LIMIT);
      remove.forEach(function (e) { if (e.parentNode) e.parentNode.removeChild(e); });
    }
  }

  function addUserMsg(text) {
    var w = el('div', 'ck-user');
    w.innerHTML = '<div class="ck-user-row"><span class="ck-prompt-sym">~</span><div class="ck-user-text">' + escHtml(text) + '</div></div>';
    msgsContainer.appendChild(w);
    msgEls.push(w);
    trimMsgs();
    scrollBottom();
  }

  function addBotMsg(content, reasoning) {
    var w   = el('div', 'ck-bot');
    var hdr = el('div', 'ck-bot-hdr');
    hdr.innerHTML = '<i class="ph-fill ph-robot" style="font-size:16px"></i><span class="ck-bot-name">chatK</span>';
    var body = el('div', 'ck-bot-body');
    if (reasoning) {
      var tb = makeThinkBlock();
      tb.append(reasoning);
      tb.finalize();
      body.appendChild(tb.el);
    }
    body.appendChild(renderContent(content, onInsertCode));
    w.appendChild(hdr);
    w.appendChild(body);
    msgsContainer.appendChild(w);
    msgEls.push(w);
    trimMsgs();
    scrollBottom();
  }

  function startBotStream() {
    var w    = el('div', 'ck-bot ck-streaming');
    var hdr  = el('div', 'ck-bot-hdr');
    hdr.innerHTML = '<i class="ph-fill ph-robot" style="font-size:16px"></i><span class="ck-bot-name">chatK</span>';
    var body = el('div', 'ck-bot-body');
    w.appendChild(hdr);
    w.appendChild(body);
    msgsContainer.appendChild(w);
    scrollBottom();

    var thinkBlock = null;
    var rawContent = '';
    var rawThink   = '';
    var rafPending = false;

    function flush() {
      rafPending = false;
      // Remove non-thinking children
      var kids = Array.prototype.slice.call(body.childNodes);
      kids.forEach(function (n) { if (!n.classList || !n.classList.contains('ck-think')) n.parentNode.removeChild(n); });
      body.appendChild(renderContent(rawContent, onInsertCode));
      scrollBottom();
    }

    return {
      appendReasoning: function (chunk) {
        rawThink += chunk;
        if (!thinkBlock) { thinkBlock = makeThinkBlock(); body.insertBefore(thinkBlock.el, body.firstChild); }
        thinkBlock.append(chunk);
      },
      appendChunk: function (chunk) {
        rawContent += chunk;
        if (!rafPending) { rafPending = true; requestAnimationFrame(flush); }
      },
      finalize: function () {
        w.classList.remove('ck-streaming');
        if (thinkBlock) thinkBlock.finalize();
        flush();
        msgEls.push(w);
        trimMsgs();
      }
    };
  }

  function showLoading() {
    var w = el('div', 'ck-loading');
    w.innerHTML = '<div class="ck-loading-row"><i class="ph-bold ph-terminal"></i><span class="ck-loading-txt">processing request</span></div>';
    msgsContainer.appendChild(w);
    scrollBottom();
    return function () { if (w.parentNode) w.parentNode.removeChild(w); };
  }

  function showError(msg) {
    var e = el('div', 'ck-err');
    e.textContent = '⚠ ' + msg;
    msgsContainer.appendChild(e);
    scrollBottom();
  }

  function clearMsgs() { msgEls = []; msgsContainer.innerHTML = ''; }

  // ══════════════════════════════════════════════════════════════
  // SETTINGS UI
  // ══════════════════════════════════════════════════════════════
  function buildSettingsOverlay(panel, onClose) {
    var overlay = el('div', 'ck-settings-overlay');
    overlay.addEventListener('click', function (e) { if (e.target === overlay) onClose(); });

    var box  = el('div', 'ck-settings-box');
    var hdr  = el('div', 'ck-settings-hdr');
    hdr.innerHTML = '<span><i class="ph ph-gear"></i> Settings</span>';
    var xBtn = el('button', 'ck-ibtn');
    xBtn.innerHTML = '<i class="ph ph-x"></i>';
    xBtn.addEventListener('click', onClose);
    hdr.appendChild(xBtn);

    var body = el('div', 'ck-settings-body');
    var s    = loadSettings();

    // Helper: field wrapper
    function field(labelText, inputEl) {
      var wrap = el('div', 'ck-field');
      var lbl  = el('label', 'ck-label');
      lbl.textContent = labelText;
      wrap.appendChild(lbl);
      wrap.appendChild(inputEl);
      return wrap;
    }

    // Provider select
    var provSel = el('select', 'ck-select');
    Object.keys(PROVIDER_META).forEach(function (id) {
      var opt = document.createElement('option');
      opt.value = id; opt.textContent = PROVIDER_META[id].name;
      if (id === s.provider) opt.selected = true;
      provSel.appendChild(opt);
    });
    body.appendChild(field('Provider', provSel));

    // API Key
    var keyInp = el('input', 'ck-input');
    keyInp.type = 'password';
    keyInp.value = getApiKey(s.provider);
    keyInp.placeholder = 'Paste API key…';
    body.appendChild(field('API Key', keyInp));

    // Model wrapper (rebuilt on provider change)
    var modelWrap = el('div');
    body.appendChild(field('Model', modelWrap));

    // Base URL (Ollama/Custom only)
    var baseInp = el('input', 'ck-input');
    baseInp.type = 'url';
    baseInp.value = s.customBaseUrl || '';
    baseInp.placeholder = 'http://localhost:11434';
    var baseField = field('Base URL', baseInp);
    body.appendChild(baseField);

    // Temperature
    var tempWrap = el('div', 'ck-slider-row');
    var tempSlider = el('input');
    tempSlider.type = 'range'; tempSlider.min = '0'; tempSlider.max = '1'; tempSlider.step = '0.1';
    tempSlider.value = s.temperature;
    var tempLbl = el('span');
    tempLbl.textContent = Number(s.temperature).toFixed(1);
    tempSlider.addEventListener('input', function () { tempLbl.textContent = tempSlider.value; });
    tempWrap.appendChild(tempSlider); tempWrap.appendChild(tempLbl);
    body.appendChild(field('Temperature', tempWrap));

    // Stream toggle
    var streamLabel = el('label', 'ck-toggle');
    var streamChk   = el('input');
    streamChk.type = 'checkbox'; streamChk.checked = s.stream;
    var streamTrack = el('div', 'ck-track');
    streamLabel.appendChild(streamChk); streamLabel.appendChild(streamTrack);
    body.appendChild(field('Stream', streamLabel));

    // System prompt
    var sysTa = el('textarea', 'ck-textarea');
    sysTa.value = s.systemPrompt; sysTa.rows = 3;
    body.appendChild(field('System Prompt', sysTa));

    // Sync model dropdown + base URL visibility
    function syncProvider(provId) {
      var meta = PROVIDER_META[provId];
      baseField.style.display = meta.needsBase ? 'block' : 'none';
      keyInp.value = getApiKey(provId);
      modelWrap.innerHTML = '';
      if (meta.fetchModels) {
        var sel = el('select', 'ck-select');
        var loadOpt = document.createElement('option');
        loadOpt.value = s.model; loadOpt.textContent = s.model + ' (loading…)';
        sel.appendChild(loadOpt);
        sel.addEventListener('change', function () { s.model = sel.value; });
        modelWrap.appendChild(sel);
        var Cls = PROVIDER_CLASSES[provId];
        if (Cls) {
          var tmpProvider = new Cls({ apiKey: getApiKey(provId), customBaseUrl: baseInp.value });
          tmpProvider.getModels().then(function (models) {
            sel.innerHTML = '';
            models.forEach(function (m) {
              var o = document.createElement('option');
              o.value = m.id; o.textContent = m.name || m.id;
              if (m.id === s.model) o.selected = true;
              sel.appendChild(o);
            });
          }).catch(function () { loadOpt.textContent = s.model; });
        }
      } else {
        var inp = el('input', 'ck-input');
        inp.type = 'text'; inp.value = s.model;
        inp.placeholder = meta.defaultModel || 'model-id';
        inp.addEventListener('input', function () { s.model = inp.value; });
        modelWrap.appendChild(inp);
      }
    }

    provSel.addEventListener('change', function () {
      s.provider = provSel.value;
      s.model = PROVIDER_META[provSel.value].defaultModel;
      syncProvider(s.provider);
    });

    syncProvider(s.provider);

    // Save
    var saveBtn = el('button', 'ck-save-btn');
    saveBtn.textContent = 'Save Settings';
    saveBtn.addEventListener('click', function () {
      s.apiKey      = keyInp.value;
      s.temperature = parseFloat(tempSlider.value);
      s.stream      = streamChk.checked;
      s.systemPrompt = sysTa.value;
      s.customBaseUrl = baseInp.value;
      saveSettings(s);
      onClose();
    });

    box.appendChild(hdr);
    box.appendChild(body);
    box.appendChild(saveBtn);
    overlay.appendChild(box);
    panel.appendChild(overlay);

    return overlay;
  }

  // ══════════════════════════════════════════════════════════════
  // MAIN APP
  // ══════════════════════════════════════════════════════════════
  var panel, textarea, ctxBar, sendBtn;
  var activeProvider = null;
  var busy = false;
  var currentSelection = null;
  var teardowns = [];
  var panelOpen = false;

  function togglePanel(to) {
    panelOpen = (to !== undefined) ? to : !panelOpen;
    if (panelOpen) {
      panel.classList.add('open');
      var scrim = document.getElementById('chatk-scrim');
      if (scrim) { scrim.style.display = 'block'; requestAnimationFrame(function () { scrim.classList.add('on'); }); }
      var fab = document.getElementById('chatk-fab');
      if (fab) fab.classList.add('open');
    } else {
      panel.classList.remove('open');
      var scrim2 = document.getElementById('chatk-scrim');
      if (scrim2) {
        scrim2.classList.remove('on');
        setTimeout(function () { if (!scrim2.classList.contains('on')) scrim2.style.display = 'none'; }, 200);
      }
      var fab2 = document.getElementById('chatk-fab');
      if (fab2) fab2.classList.remove('open');
    }
  }

  function insertCode(code) {
    try {
      if (typeof editorManager !== 'undefined' && editorManager.editor) {
        editorManager.editor.insert(code);
        return;
      }
    } catch (e) {}
    copyToClipboard(code);
  }

  function buildUI() {
    var root = el('div');
    root.id = 'chatk-root';
    document.body.appendChild(root);

    // Scrim
    var scrim = el('div');
    scrim.id = 'chatk-scrim';
    scrim.addEventListener('click', function () { togglePanel(false); });
    root.appendChild(scrim);

    // FAB
    var fab = el('button');
    fab.id = 'chatk-fab';
    fab.title = 'AI Chat';
    fab.innerHTML = '<i class="ph-bold ph-terminal-window"></i>';
    fab.addEventListener('click', function () { togglePanel(); });
    root.appendChild(fab);

    // Panel
    panel = el('div');
    panel.id = 'chatk-panel';

    // ── Header
    var hdr = el('div', 'ck-header');
    var hl  = el('div', 'ck-header-left');
    hl.innerHTML = '<span class="ck-title"><i class="ph ph-terminal-window"></i>chatK<span>.sh</span></span>';
    var hr = el('div', 'ck-hbtns');

    function iconBtn(icon, title, fn, extra) {
      var b = el('button', 'ck-ibtn' + (extra ? ' ' + extra : ''));
      b.innerHTML = '<i class="ph ' + icon + '"></i>';
      b.title = title;
      b.addEventListener('click', fn);
      return b;
    }

    hr.appendChild(iconBtn('ph-trash', 'Clear chat', function () {
      clearMsgs(); convClear();
      var welcome = buildWelcome();
      msgsContainer.appendChild(welcome);
    }));
    hr.appendChild(iconBtn('ph-gear', 'Settings', function () {
      buildSettingsOverlay(panel, function () {
        var ov = panel.querySelector('.ck-settings-overlay');
        if (ov) ov.parentNode.removeChild(ov);
      });
    }));
    hr.appendChild(iconBtn('ph-x', 'Close', function () { togglePanel(false); }, 'danger'));

    hdr.appendChild(hl);
    hdr.appendChild(hr);

    // ── Messages
    var msgs = el('div', 'ck-msgs');
    initRenderer(msgs, insertCode);

    // ── Welcome
    function buildWelcome() {
      var w = el('div', 'ck-welcome');
      w.innerHTML = [
        '<div class="ck-init">&gt; initializing chatK v1.0.0...</div>',
        '<div class="ck-init">&gt; by Fikri Wardana | github.com/fikriwardana</div>',
        '<div class="ck-init">&gt; connection established.</div>',
        '<div class="ck-welcome-msg" style="margin-top:8px">',
        'Sistem siap. Tap <code>⚙️</code> untuk set API key, lalu mulai chat.',
        '<br>Select kode di editor untuk menyertakannya sebagai konteks.',
        '</div>'
      ].join('');
      return w;
    }
    msgs.appendChild(buildWelcome());
    msgsContainer = msgs;

    // ── Quick chips
    var chips = el('div', 'ck-chips');
    var chipScroll = el('div', 'ck-chips-scroll');
    var chipDefs = [
      { cls: 'c-explain', icon: 'ph-info',        label: 'Jelaskan Kode', text: '/explain ' },
      { cls: 'c-fix',     icon: 'ph-bug',          label: 'Cari Bug',     text: '/fix ' },
      { cls: 'c-opt',     icon: 'ph-magic-wand',   label: 'Optimasi',     text: '/optimize ' },
      { cls: 'c-ref',     icon: 'ph-recycle',      label: 'Refactor',     text: '/refactor ' }
    ];
    chipDefs.forEach(function (d) {
      var chip = el('button', 'ck-chip ' + d.cls);
      chip.innerHTML = '<i class="ph ' + d.icon + '"></i>' + d.label;
      chip.addEventListener('click', function () {
        textarea.value = d.text;
        textarea.focus();
        togglePanel(true);
      });
      chipScroll.appendChild(chip);
    });
    chips.appendChild(chipScroll);

    // ── Footer
    var footer = el('div', 'ck-footer');
    ctxBar = el('div', 'ck-ctx');
    var inputWrap = el('div', 'ck-input-wrap');
    var sym = el('span', 'ck-sym');
    sym.textContent = '❯';
    textarea = el('textarea', 'ck-ta');
    textarea.placeholder = 'Ketik perintah atau tanya…';
    textarea.rows = 1;
    textarea.addEventListener('input', function () {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 140) + 'px';
    });
    textarea.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); doSend(); }
    });
    sendBtn = el('button', 'ck-send');
    sendBtn.title = 'Send';
    sendBtn.innerHTML = '<i class="ph-bold ph-arrow-up"></i>';
    sendBtn.addEventListener('click', doSend);

    inputWrap.appendChild(sym);
    inputWrap.appendChild(textarea);
    inputWrap.appendChild(sendBtn);
    footer.appendChild(ctxBar);
    footer.appendChild(inputWrap);

    panel.appendChild(hdr);
    panel.appendChild(msgs);
    panel.appendChild(chips);
    panel.appendChild(footer);
    root.appendChild(panel);
  }

  // ── Send ─────────────────────────────────────────────────────
  function doSend() {
    var val = textarea.value.trim();
    if (!val || busy) return;

    var msg = currentSelection
      ? val + '\n\n```\n' + currentSelection + '\n```'
      : val;

    var displayText = val + (currentSelection ? '\n[+ ' + currentSelection.split('\n').length + ' lines from editor]' : '');
    addUserMsg(displayText);
    convAdd('user', msg);

    textarea.value = '';
    textarea.style.height = 'auto';
    busy = true;
    sendBtn.disabled = true;

    var s = loadSettings();
    var removeLoading = showLoading();

    var Cls = PROVIDER_CLASSES[s.provider];
    if (!Cls) {
      removeLoading();
      showError('Unknown provider: ' + s.provider);
      busy = false; sendBtn.disabled = false;
      return;
    }

    activeProvider = new Cls({
      apiKey:        getApiKey(s.provider),
      model:         s.model,
      temperature:   s.temperature,
      stream:        s.stream,
      customBaseUrl: s.customBaseUrl
    });

    var messages = convGetMsgs(s.systemPrompt);

    var promise;
    if (s.stream) {
      var stream = startBotStream();
      var fullContent = '';
      promise = activeProvider.sendMessage(
        messages,
        function (chunk) { fullContent += chunk; stream.appendChunk(chunk); },
        function (reasoning) { stream.appendReasoning(reasoning); }
      ).then(function () {
        stream.finalize();
        convAdd('assistant', fullContent);
      });
    } else {
      promise = activeProvider.sendMessage(messages, null, null).then(function (r) {
        addBotMsg(r.content, r.reasoning || null);
        convAdd('assistant', r.content);
      });
    }

    promise
      .catch(function (err) {
        if (err && err.name !== 'AbortError') {
          showError(err.message || 'Unknown error');
        }
      })
      .then(function () {
        removeLoading();
        busy = false;
        sendBtn.disabled = false;
      });
  }

  // ── Editor selection watcher ─────────────────────────────────
  function watchSelection() {
    var update = debounce(function () {
      try {
        if (typeof editorManager === 'undefined') return;
        var editor = editorManager.editor;
        var session = editorManager.activeFile && editorManager.activeFile.session;
        if (!editor || !session) return;
        var selection = editor.getSelection();
        var range = selection.getRange();
        if (!range.isEmpty()) {
          var text = session.getTextRange(range);
          currentSelection = text;
          var lines = text.split('\n').length;
          ctxBar.textContent = '📎 ' + lines + ' line' + (lines !== 1 ? 's' : '') + ' selected';
          ctxBar.style.display = 'block';
        } else {
          currentSelection = null;
          ctxBar.style.display = 'none';
        }
      } catch (e) {}
    }, 300);

    try {
      if (typeof editorManager !== 'undefined' && editorManager.editor) {
        editorManager.editor.on('changeSelection', update);
        teardowns.push(function () {
          try { editorManager.editor.off('changeSelection', update); } catch (e) {}
        });
      }
    } catch (e) {}
  }

  // ── Commands ─────────────────────────────────────────────────
  function registerCommands() {
    try {
      if (typeof acode === 'undefined') return;
      var cmds = acode.require && acode.require('commands');
      if (!cmds) return;
      cmds.add(PLUGIN_ID, {
        name: 'Toggle AI Chat',
        bindKey: { win: 'Ctrl-Shift-A', mac: 'Command-Shift-A' },
        exec: function () { togglePanel(); }
      });
      cmds.add(PLUGIN_ID + '_explain', {
        name: 'Explain selected code',
        bindKey: { win: 'Ctrl-Shift-E', mac: 'Command-Shift-E' },
        exec: function () {
          if (currentSelection) {
            togglePanel(true);
            textarea.value = 'Jelaskan kode ini:';
            doSend();
          }
        }
      });
      teardowns.push(function () {
        try { cmds.remove(PLUGIN_ID); cmds.remove(PLUGIN_ID + '_explain'); } catch (e) {}
      });
    } catch (e) {}
  }

  // ── Load external deps ────────────────────────────────────────
  function loadDeps() {
    function addScript(id, src) {
      if (!document.getElementById(id)) {
        var s = document.createElement('script');
        s.id = id; s.src = src; s.async = true;
        document.head.appendChild(s);
      }
    }
    function addLink(id, href) {
      if (!document.getElementById(id)) {
        var l = document.createElement('link');
        l.id = id; l.rel = 'stylesheet'; l.href = href;
        document.head.appendChild(l);
      }
    }
    addScript('phosphor-icons', 'https://unpkg.com/@phosphor-icons/web');
    addScript('marked-js',      'https://cdnjs.cloudflare.com/ajax/libs/marked/9.1.6/marked.min.js');
    addScript('hljs',           'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js');
    addLink('hljs-css',         'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/base16/tomorrow-night.min.css');
  }

  // ══════════════════════════════════════════════════════════════
  // INIT / DESTROY
  // ══════════════════════════════════════════════════════════════
  function boot() {
    if (document.getElementById('chatk-root')) return;
    try {
      injectCSS();
      loadDeps();
      buildUI();
      watchSelection();
      registerCommands();
    } catch (e) {
      console.error('[chatK] init error:', e);
    }
  }

  function destroy() {
    teardowns.forEach(function (fn) { try { fn(); } catch (e) {} });
    if (activeProvider && activeProvider.abort) activeProvider.abort();
    var root = document.getElementById('chatk-root');
    if (root) root.parentNode.removeChild(root);
    var css = document.getElementById('chatk-css');
    if (css) css.parentNode.removeChild(css);
  }

  // ══════════════════════════════════════════════════════════════
  // LIFECYCLE
  // ══════════════════════════════════════════════════════════════
  if (typeof acode !== 'undefined') {
    acode.setPluginInit(PLUGIN_ID, function (baseUrl, $page, { cacheFile, cacheFileUrl }) {
      boot();
    });
    acode.setPluginUnmount(PLUGIN_ID, function () {
      destroy();
    });
  } else {
    // Dev/browser fallback
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }

})();
