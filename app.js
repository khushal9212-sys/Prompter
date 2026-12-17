/* PROMPTER — UI */
(function () {
  "use strict";

  var E = window.PrompterEngine;
  var $ = function (id) { return document.getElementById(id); };

  var els = {
    q: $("q"),
    compile: $("compile"),
    output: $("output"),
    shatter: $("shatter"),
    stage: $("stageContent"),
    charCount: $("charCount"),
    tokCount: $("tokCount"),
    history: $("history"),
    clearHistory: $("clearHistory"),
    toast: $("toast")
  };

  var state = {
    forcedId: null,
    lastQuery: "",
    aiNote: null
  };

  var REDUCED = false;
  try { REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  /* ---------- utils ---------- */

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { els.toast.classList.remove("show"); }, 1800);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (e) { reject(e); }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  function highlightPrompt(text) {
    return text.split("\n").map(function (line) {
      var e = esc(line);
      var m = e.match(/^([A-Z][A-Z0-9 _\/-]{1,40}):(.*)$/);
      if (m) return '<span class="k">' + m[1] + ':</span>' + m[2];
      if (/^[A-Z][A-Z0-9 _\/-]{2,}$/.test(e)) return '<span class="k">' + e + "</span>";
      return e;
    }).join("\n");
  }

  function signalRatio(prompt) {
    var lines = prompt.split("\n").filter(function (l) { return l.trim(); });
    if (!lines.length) return 100;
    var spec = lines.filter(function (l) {
      return /^- /.test(l) || /^[A-Z][A-Z0-9 _\/-]+:/.test(l) || l.indexOf("->") !== -1;
    });
    return Math.round((spec.length / lines.length) * 100);
  }

  function specSections(c) {
    return [
      { key: "api", label: "API", items: c.api, wide: true, mono: true },
      { key: "states", label: "STATE MACHINE", items: [c.states.join("  ->  ")], wide: true },
      { key: "behavior", label: "BEHAVIOR", items: c.behavior, wide: true },
      { key: "a11y", label: "ACCESSIBILITY", items: c.a11y },
      { key: "edges", label: "EDGE CASES", items: c.edges },
      { key: "done", label: "DONE WHEN", items: c.done, wide: true }
    ];
  }

  /* ---------- render ---------- */

  function render(result) {
    var a = result.analysis;
    var c = a.primary;
    var fb = !!result.fallback;
    var conf = Math.max(2, Math.min(99, Math.round(a.confidence * 100)));
    var signal = signalRatio(result.prompt);
    var sectionCount = specSections(c).length;

    var altList = a.candidates.filter(function (cand) {
      if (fb) return cand.confidence >= 0.15;
      return cand.id === c.id || cand.confidence >= 0.62;
    }).slice(0, 5);
    var alts = altList.map(function (cand) {
      var pct = Math.round(cand.confidence * 100);
      return '<button type="button" class="alt ' + (cand.id === c.id && !fb ? "on" : "") + '" data-id="' + cand.id + '" title="' + esc(cand.cat) + '">' +
        esc(cand.name) + '<span class="pct">' + pct + "%</span></button>";
    }).join("");

    var vocab = (c.vocab || []).map(function (v) {
      var def = E.glossaryFor(v);
      return '<span class="v-chip" title="' + esc(def || "expert term") + '">' + esc(v) + "</span>";
    }).join("");

    var specs = specSections(c).map(function (s) {
      var items = s.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
      return '<div class="spec-cell ' + (s.wide ? "wide " : "") + (s.mono ? "api" : "") + '">' +
        "<h4>" + esc(s.label) + "</h4><ul>" + items + "</ul></div>";
    }).join("");

    var hitText = fb
      ? (altList.length ? "no confident match — pick a guess to lock a spec" : "no confident match — generic prompt")
      : (state.aiNote ? state.aiNote : (a.hits.length ? "matched: " + a.hits.slice(0, 3).join(" · ") : "no direct phrase hit — nearest pattern"));
    var title = fb ? "Unmapped" : c.name;
    var intent = fb
      ? (altList.length
        ? "No known pattern crossed the confidence line. Use the generic prompt below, or click the closest match to lock a full spec."
        : "That didn't map to any known pattern. The generic prompt below still ships; rephrase with a concrete noun for a full spec.")
      : c.intent + ".";

    var html =
      '<div class="res-head">' +
        '<div class="res-eyebrow">' +
          '<span class="cat-pill' + (fb ? " warn" : "") + '">' + (fb ? "UNMAPPED" : esc(c.cat)) + "</span>" +
          '<span class="hits">' + esc(hitText) + "</span>" +
        "</div>" +
        '<h2 class="res-title">' + esc(title) + '<span class="dot' + (fb ? " warn" : "") + '">●</span></h2>' +
        '<p class="res-intent">' + esc(intent) + "</p>" +
        '<div class="meter-row">' +
          '<div class="meter"><i class="' + (fb ? "warn" : "") + '" style="width:' + conf + '%"></i></div>' +
          '<span class="conf">confidence <b>' + conf + "%</b></span>" +
        "</div>" +
      "</div>" +

      (altList.length
        ? '<div class="alts"><span class="lbl">' + (fb ? "CLOSEST GUESSES" : "ALTERNATES") + "</span>" + alts + "</div>"
        : "") +

      '<div class="metrics">' +
        '<div class="metric"><div class="num">~' + result.tokens + "</div><div class=\"cap\">prompt tokens</div></div>" +
        '<div class="metric"><div class="num">' + (fb ? "—" : sectionCount) + "</div><div class=\"cap\">" + (fb ? "generic prompt" : "spec sections") + "</div></div>" +
        '<div class="metric"><div class="num"><em>' + signal + "%</em></div><div class=\"cap\">signal ratio</div></div>" +
      "</div>" +

      '<div class="prompt-zone">' +
        '<div class="zone-bar">' +
          '<span class="t">' + (fb ? "GENERIC PROMPT" : "COMPILED PROMPT") + "</span>" +
          '<span class="acts">' +
            (fb ? "" : '<button type="button" class="btn" id="copyJson">JSON spec</button>') +
            '<button type="button" class="btn primary" id="copyPrompt">' + copyIcon() + "Copy prompt</button>" +
          "</span>" +
        "</div>" +
        '<pre class="prompt" id="promptText">' + highlightPrompt(result.prompt) + "</pre>" +
        '<p class="res-note">Token count is a BPE-style estimate, not a tokenizer verdict. ' +
          (fb ? "Rephrase with a concrete noun (popup, table, dropdown, calendar) to get a real spec." : "Paste the block as-is — no context, no examples, no clarification loop.") +
        "</p>" +
      "</div>" +

      (fb ? "" :
      '<div class="vocab-zone">' +
        '<div class="t">EXPERT VOCABULARY <small>hover for definition</small></div>' +
        '<div class="vocab">' + vocab + "</div>" +
      "</div>" +

      '<div class="spec-zone">' +
        '<div class="t">SPEC <small>what the model must build</small></div>' +
        '<div class="spec-grid">' + specs + "</div>" +
        '<div class="res-foot">' +
          "<span><b>input</b> " + esc(state.lastQuery.slice(0, 90)) + (state.lastQuery.length > 90 ? "…" : "") + "</span>" +
          "<span><b>scope</b> framework-agnostic</span>" +
          "<span><b>output</b> one prompt, any model</span>" +
        "</div>" +
      "</div>") +

      (fb ? decodeBlock() + '<div class="spec-zone"><div class="res-foot"><span><b>input</b> ' + esc(state.lastQuery.slice(0, 90)) + "</span><span><b>scope</b> framework-agnostic</span><span><b>output</b> generic prompt</span></div></div>" : "");

    els.stage.innerHTML = html;
    bindResult(result);
  }

  function copyIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
  }

  function bindResult(result) {
    var a = result.analysis;

    document.querySelectorAll(".alt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-id");
        state.forcedId = (!result.fallback && id === a.primary.id) ? null : id;
        compile();
      });
    });

    var cp = $("copyPrompt");
    if (cp) cp.addEventListener("click", function () {
      copyText(result.prompt).then(function () {
        toast("Prompt copied — ~" + result.tokens + " tokens");
      }).catch(function () { toast("Copy blocked by browser"); });
    });

    var cj = $("copyJson");
    if (cj) cj.addEventListener("click", function () {
      var c = a.primary;
      var payload = {
        pattern: c.name,
        category: c.cat,
        intent: c.intent,
        api: c.api,
        states: c.states,
        behavior: c.behavior,
        accessibility: c.a11y,
        edgeCases: c.edges,
        vocabulary: c.vocab,
        doneWhen: c.done,
        prompt: result.prompt
      };
      copyText(JSON.stringify(payload, null, 2)).then(function () {
        toast("JSON spec copied");
      }).catch(function () { toast("Copy blocked by browser"); });
    });

    if (result.fallback) bindDecode();
  }

  /* ---------- AI decode (bring your own key, only for unmatched requests) ---------- */

  var AI_PRESETS = {
    openai: { url: "https://api.openai.com/v1/chat/completions", model: "gpt-4o-mini", label: "OpenAI" },
    openrouter: { url: "https://openrouter.ai/api/v1/chat/completions", model: "openai/gpt-4o-mini", label: "OpenRouter" },
    groq: { url: "https://api.groq.com/openai/v1/chat/completions", model: "llama-3.1-8b-instant", label: "Groq" },
    ollama: { url: "http://localhost:11434/v1/chat/completions", model: "llama3.2", label: "Ollama (local, no key)" },
    custom: { url: "", model: "", label: "Custom endpoint" }
  };
  var AIKEY = "prompter.ai.v1";

  /* ---------- AI model settings (bottom bar; used only for Unmapped requests) ---------- */

  function getAI() {
    try { return JSON.parse(localStorage.getItem(AIKEY) || "{}") || {}; } catch (e) { return {}; }
  }

  function saveAI(cfg) {
    try { localStorage.setItem(AIKEY, JSON.stringify(cfg)); } catch (e) {}
  }

  function aiReady(cfg) {
    return !!(cfg && cfg.url && cfg.model);
  }

  function openSidebar() {
    document.body.classList.add("sidebar-open");
    var b = $("menuBtn"), s = $("sceneMenu");
    if (b) b.setAttribute("aria-expanded", "true");
    if (s) s.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    document.body.classList.remove("sidebar-open");
    var b = $("menuBtn"), s = $("sceneMenu");
    if (b) b.setAttribute("aria-expanded", "false");
    if (s) s.setAttribute("aria-expanded", "false");
  }

  function toggleSidebar() {
    if (document.body.classList.contains("sidebar-open")) closeSidebar();
    else openSidebar();
  }

  function openAiDock() {
    var dock = $("aiDock"), panel = $("aiFields"), tog = $("aiToggle");
    if (!dock || !panel) return;
    dock.classList.add("open");
    panel.hidden = false;
    if (tog) tog.setAttribute("aria-expanded", "true");
  }

  function closeAiDock() {
    var dock = $("aiDock"), panel = $("aiFields"), tog = $("aiToggle");
    if (!dock || !panel) return;
    dock.classList.remove("open");
    panel.hidden = true;
    if (tog) tog.setAttribute("aria-expanded", "false");
  }

  function syncAiBar() {
    var sum = $("aiBarSummary"), dock = $("aiDock");
    var cfg = getAI(), ready = aiReady(cfg);
    if (dock) dock.classList.toggle("has-ai", ready);
    if (!sum) return;
    if (ready) {
      var p = AI_PRESETS[cfg.preset] || AI_PRESETS.custom;
      sum.textContent = cfg.model + " · " + p.label + " · saved";
    } else {
      sum.textContent = "optional · no model selected";
    }
  }

  function focusAi() {
    openAiDock();
    var urlIn = $("aiUrl"), modelIn = $("aiModel"), keyIn = $("aiKey"), presetSel = $("aiPreset");
    var target = presetSel;
    if (urlIn && urlIn.value.trim() && modelIn && modelIn.value.trim()) {
      target = keyIn && !keyIn.value.trim() ? keyIn : modelIn;
    }
    if (target) { try { target.focus({ preventScroll: true }); } catch (e) {} }
  }

  function setSaveStatus(msg, cls) {
    var st = $("aiSaveStatus");
    if (!st) return;
    st.textContent = msg;
    st.className = "ai-status" + (cls ? " " + cls : "");
  }

  function bindAIForm() {
    var form = $("aiForm");
    if (!form) return;
    var presetSel = $("aiPreset"), modelIn = $("aiModel"), keyIn = $("aiKey"), urlIn = $("aiUrl");
    var saved = getAI();
    var preset = AI_PRESETS[saved.preset] ? saved.preset : "openai";
    var p = AI_PRESETS[preset];

    presetSel.innerHTML = Object.keys(AI_PRESETS).map(function (k) {
      return '<option value="' + k + '">' + esc(AI_PRESETS[k].label) + "</option>";
    }).join("");
    presetSel.value = preset;
    urlIn.value = saved.url != null ? saved.url : p.url;
    modelIn.value = saved.model != null ? saved.model : p.model;
    keyIn.value = saved.key || "";
    keyIn.placeholder = preset === "ollama" ? "not needed for Ollama" : "sk-...";

    presetSel.addEventListener("change", function () {
      var np = AI_PRESETS[presetSel.value] || AI_PRESETS.custom;
      urlIn.value = np.url;
      modelIn.value = np.model;
      keyIn.placeholder = presetSel.value === "ollama" ? "not needed for Ollama" : "sk-...";
      setSaveStatus("");
    });

    var tog = $("aiToggle");
    if (tog) tog.addEventListener("click", function () {
      if ($("aiDock").classList.contains("open")) closeAiDock();
      else openAiDock();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var cfg = {
        preset: presetSel.value,
        url: urlIn.value.trim(),
        model: modelIn.value.trim(),
        key: keyIn.value.trim()
      };
      if (!cfg.url) { setSaveStatus("Endpoint is required.", "err"); urlIn.focus(); return; }
      if (!cfg.model) { setSaveStatus("Model is required.", "err"); modelIn.focus(); return; }
      saveAI(cfg);
      syncAiBar();
      setSaveStatus("Saved — used only for Unmapped requests.", "ok");
      refreshDecodeUi();
      toast("AI model saved");
    });

    syncAiBar();
  }

  function foundComp(id) {
    for (var i = 0; i < E.components.length; i++) if (E.components[i].id === id) return E.components[i];
    return null;
  }

  function routerPrompt() {
    var ids = E.components.map(function (c) { return c.id + ": " + c.name; }).join("\n");
    return "You route vague UI requests to a canonical UI pattern id. " +
      "The user writes in plain, broken or slang English; infer what they want built.\n" +
      "Valid ids (id: name):\n" + ids + "\n\n" +
      'Pick the single best id that describes the pattern to build. If nothing fits, use "none". ' +
      'Reply with JSON only, no markdown: {"id":"<id or none>"}';
  }

  function decodeWithAI(query, cfg, done) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 45000) : null;
    var headers = { "Content-Type": "application/json" };
    if (cfg.key) headers.Authorization = "Bearer " + cfg.key;

    fetch(cfg.url, {
      method: "POST",
      headers: headers,
      signal: ctrl ? ctrl.signal : undefined,
      body: JSON.stringify({
        model: cfg.model,
        temperature: 0,
        messages: [
          { role: "system", content: routerPrompt() },
          { role: "user", content: query }
        ]
      })
    }).then(function (res) {
      return res.text().then(function (t) {
        if (timer) clearTimeout(timer);
        if (!res.ok) throw new Error("HTTP " + res.status + " — " + t.slice(0, 160).replace(/\s+/g, " "));
        var data;
        try { data = JSON.parse(t); } catch (e) { throw new Error("Endpoint did not return JSON"); }
        var content = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
        if (typeof content !== "string") throw new Error("No message content in the response");
        var m = content.match(/\{[\s\S]*\}/);
        var id = "none";
        if (m) { try { id = String(JSON.parse(m[0]).id || "none").trim(); } catch (e) {} }
        done(null, id);
      });
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      done(err && err.name === "AbortError" ? "Request timed out" : ((err && err.message) || "Network error"));
    });
  }

  function decodeBlock() {
    var saved = getAI();
    var ready = aiReady(saved);
    var st = E.stats ? E.stats() : { phrasings: 0, components: E.components.length };
    return '<div class="decode">' +
      '<div class="decode-bar">' +
        '<div class="decode-title"><span class="eyebrow">AI DECODE</span><span class="decode-sub">entirely optional · your key, your bill</span></div>' +
      "</div>" +
      '<p class="decode-copy">The <b>free local brain</b> already checked ' + fmtNum(st.phrasings) + ' phrasings across ' + fmtNum(st.components) +
        " patterns, with no API calls and no cost, and found no confident match. If you want a second opinion, plug in your own OpenAI-compatible model — the key stays in this browser and is sent only to the endpoint you set.</p>" +
      '<div class="decode-go" id="aiGoRow">' +
        '<button type="button" class="btn primary" id="aiRun">' + (ready ? "Ask " + esc(saved.model) : "Use my AI") + "</button>" +
        '<span class="ai-status" id="aiStatus">' + (ready ? "using model saved in the bottom AI bar" : "set provider, model & key in the bottom AI bar") + "</span>" +
      "</div>" +
    "</div>";
  }

  function refreshDecodeUi() {
    var run = $("aiRun"), st = $("aiStatus");
    if (!run) return;
    var saved = getAI();
    var ready = aiReady(saved);
    run.textContent = ready ? "Ask " + saved.model : "Use my AI";
    if (st) {
      st.className = "ai-status";
      st.textContent = ready ? "using model saved in the bottom AI bar" : "set provider, model & key in the bottom AI bar";
    }
  }

  function bindDecode() {
    var run = $("aiRun");
    if (!run) return;
    var status = $("aiStatus");

    function setStatus(msg, cls) {
      if (!status) return;
      status.textContent = msg;
      status.className = "ai-status" + (cls ? " " + cls : "");
    }

    run.addEventListener("click", function () {
      var cfg = getAI();
      if (!aiReady(cfg)) {
        setStatus("Add a provider, model and key in the bottom AI bar first.", "err");
        focusAi();
        return;
      }
      var query = els.q.value.trim();
      run.disabled = true;
      setStatus("Asking " + cfg.model + "…");

      decodeWithAI(query, cfg, function (err, id) {
        run.disabled = false;
        if (els.q.value.trim() !== query) return; /* user moved on while we waited */
        if (err) { setStatus(err, "err"); return; }
        if (!id || id === "none") { setStatus("The model did not recognise a pattern either. Try rephrasing the request.", "err"); return; }
        var comp = foundComp(id);
        if (!comp) { setStatus('Model returned an unknown id "' + id + '".', "err"); return; }
        state.forcedId = id;
        state.aiNote = "AI decode (" + cfg.model + ") → " + comp.name;
        compile({ fromAI: true });
      });
    });
  }

  /* ---------- compile ---------- */

  function commit(query, result) {
    state.lastQuery = query;
    render(result);
    saveHistory(query);
    updateCounts();
    try {
      var u = new URL(location.href);
      u.searchParams.set("q", query);
      history.replaceState(null, "", u.toString());
    } catch (e) {}
  }

  /* Where the break starts: the pointer that hit COMPILE, or the button's
     centre for keyboard / example / history triggered compiles. */
  function compileOrigin(opts) {
    if (opts && typeof opts.x === "number" && typeof opts.y === "number" && isFinite(opts.x) && isFinite(opts.y)) {
      return { x: opts.x, y: opts.y };
    }
    if (els.compile && els.compile.getBoundingClientRect) {
      var r = els.compile.getBoundingClientRect();
      if (r.width || r.height) return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    return null;
  }

  /* Next scene: the screen cracks from the click point, the output takes over
     the viewport and the glass breaks over it. */
  function compile(opts) {
    opts = opts || {};
    var query = els.q.value.trim();
    if (!query) {
      toast("Type something first — bad english is fine");
      els.q.focus();
      return;
    }
    if (!opts.fromAI) state.aiNote = null;

    var result = E.compile(query, { forceId: state.forcedId });

    /* a new compile always supersedes a break still in flight */
    if (compile._handle) { compile._handle.cancel(); compile._handle = null; }
    clearTimeout(compile._hitT);
    els.output.classList.remove("shatter-hit");

    document.body.classList.add("scene-result");
    els.output.scrollTop = 0;

    if (REDUCED || !window.PrompterShatter || !els.shatter) {
      commit(query, result);
      return;
    }

    /* The glass is painted synchronously over the viewport, the new prompt renders
       beneath it, then the pane shatters from the click point. */
    var origin = compileOrigin(opts);
    var handle = window.PrompterShatter.play(els.shatter, {
      sound: !opts.silent,
      x: origin ? origin.x : undefined,
      y: origin ? origin.y : undefined,
      onBreak: function () {
        els.output.classList.remove("shatter-hit");
        void els.output.offsetWidth;
        els.output.classList.add("shatter-hit");
        clearTimeout(compile._hitT);
        compile._hitT = setTimeout(function () { els.output.classList.remove("shatter-hit"); }, 680);
      },
      onDone: function () {
        if (compile._handle === handle) compile._handle = null;
        els.output.classList.remove("shatter-hit");
      }
    });
    compile._handle = handle;

    if (!handle) {
      try { els.shatter.style.opacity = "0"; } catch (e) {}
      commit(query, result);
      return;
    }

    commit(query, result);
  }

  function backToInput() {
    if (compile._handle) { compile._handle.cancel(); compile._handle = null; }
    clearTimeout(compile._hitT);
    els.output.classList.remove("shatter-hit");
    document.body.classList.remove("scene-result");
    try { els.shatter.style.opacity = "0"; } catch (e) {}
    try { window.scrollTo(0, 0); } catch (e) {}
    try { els.q.focus({ preventScroll: true }); } catch (e) {}
  }

  /* ---------- history ---------- */

  var HKEY = "prompter.history.v1";

  function getHistory() {
    try { return JSON.parse(localStorage.getItem(HKEY) || "[]"); } catch (e) { return []; }
  }

  function saveHistory(q) {
    var h = getHistory().filter(function (x) { return x.q !== q; });
    h.unshift({ q: q, t: Date.now() });
    h = h.slice(0, 8);
    try { localStorage.setItem(HKEY, JSON.stringify(h)); } catch (e) {}
    renderHistory();
  }

  function renderHistory() {
    var h = getHistory();
    if (!h.length) {
      els.history.innerHTML = '<span class="muted small">Nothing yet. Compile something.</span>';
      return;
    }
    els.history.innerHTML = h.map(function (x, i) {
      var active = x.q === state.lastQuery ? " active" : "";
      return '<button type="button" class="hist-item' + active + '" data-q="' + esc(x.q) + '" title="' + esc(x.q) + '">' +
        '<span class="hist-idx">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" +
        '<span class="hist-text">' + esc(x.q) + "</span></button>";
    }).join("");
    els.history.querySelectorAll(".hist-item").forEach(function (b) {
      b.addEventListener("click", function () {
        els.q.value = b.getAttribute("data-q");
        state.forcedId = null;
        state.aiNote = null;
        closeSidebar();
        compile();
      });
    });
  }

  /* ---------- free local brain stats ---------- */

  function fmtNum(n) { return Number(n).toLocaleString("en-US"); }

  function renderBrain() {
    var st = E.stats ? E.stats() : null;
    if (!st) return;
    var pat = $("brainPatterns"), phr = $("brainPhrasings"), trm = $("brainTerms"), foot = $("footBrain");
    if (pat) pat.textContent = fmtNum(st.components);
    if (phr) phr.textContent = fmtNum(st.phrasings);
    if (trm) trm.textContent = fmtNum(st.terms);
    if (foot) foot.textContent = fmtNum(st.components) + " patterns · " + fmtNum(st.phrasings) + " phrasings";
    var es = $("emptyStats");
    if (es) {
      es.innerHTML = [
        "<span>" + fmtNum(st.components) + " patterns</span>",
        "<span>" + fmtNum(st.phrasings) + " phrasings</span>",
        "<span>" + fmtNum(st.terms) + " glossary terms</span>",
        "<span>free · offline</span>"
      ].join("");
    }
  }

  /* ---------- counts ---------- */

  function updateCounts() {
    var v = els.q.value;
    if (els.charCount) els.charCount.textContent = v.length + " chars";
    if (els.tokCount) els.tokCount.textContent = "~" + E.estimateTokens(v) + " tokens";
  }

  function resizePrompt() {
    if (!els.q) return;
    els.q.style.height = "auto";
    els.q.style.height = Math.min(Math.max(els.q.scrollHeight, 84), 360) + "px";
  }

  /* ---------- boot ---------- */

  function boot() {
    els.q.addEventListener("input", function () {
      state.forcedId = null;
      state.aiNote = null;
      updateCounts();
      resizePrompt();
    });

    els.compile.addEventListener("click", function (e) {
      /* pointer clicks break from the exact click point; keyboard activation
         falls back to the button centre */
      if (e && e.detail > 0 && typeof e.clientX === "number" && typeof e.clientY === "number") {
        compile({ x: e.clientX, y: e.clientY });
      } else {
        compile();
      }
    });

    var back = $("backToInput");
    if (back) back.addEventListener("click", backToInput);

    var menu = $("menuBtn"), sceneMenu = $("sceneMenu"), sideClose = $("sideClose"), scrim = $("scrim");
    if (menu) menu.addEventListener("click", toggleSidebar);
    if (sceneMenu) sceneMenu.addEventListener("click", toggleSidebar);
    if (sideClose) sideClose.addEventListener("click", closeSidebar);
    if (scrim) scrim.addEventListener("click", closeSidebar);

    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        compile();
        return;
      }
      if (e.key === "Escape") {
        if (document.body.classList.contains("sidebar-open")) { closeSidebar(); return; }
        var dockEl = $("aiDock");
        if (dockEl && dockEl.classList.contains("open")) { closeAiDock(); return; }
        if (document.body.classList.contains("scene-result")) {
          var tag = e.target && e.target.tagName;
          if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
          backToInput();
        }
      }
    });

    els.clearHistory.addEventListener("click", function () {
      try { localStorage.removeItem(HKEY); } catch (e) {}
      state.lastQuery = "";
      renderHistory();
      toast("History cleared");
    });

    document.addEventListener("pointerdown", function (e) {
      var dockEl = $("aiDock");
      if (dockEl && dockEl.classList.contains("open") && !dockEl.contains(e.target)) closeAiDock();
    });

    bindAIForm();

    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");
    var kbd = els.compile.querySelector("kbd");
    if (kbd && isMac) kbd.textContent = "⌘";

    renderHistory();
    renderBrain();
    updateCounts();
    resizePrompt();

    var preset = "";
    try { preset = new URLSearchParams(location.search).get("q") || ""; } catch (e) {}
    if (preset) {
      els.q.value = preset;
      compile({ silent: true });
    } else {
      els.q.focus();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
