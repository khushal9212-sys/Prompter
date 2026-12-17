/* PROMPTER — matching + prompt compiler. No dependencies.
   The free local brain: merged ontology + vocab.js library, synonym/slang
   normalizer, one-edit typo repair, phrase + fuzzy scoring. No network, no key. */
(function () {
  "use strict";

  var DATA = window.PROMPTER_DATA || { components: [], glossary: {} };
  var V = window.PROMPTER_VOCAB || {};

  /* ---------- merge ontology + free vocabulary library ---------- */

  function lowerUniq(list) {
    var seen = {}, out = [];
    (list || []).forEach(function (x) {
      var s = String(x == null ? "" : x).trim();
      if (!s) return;
      var k = s.toLowerCase();
      if (seen[k]) return;
      seen[k] = 1;
      out.push(s);
    });
    return out;
  }

  var PHRASES = V.phrases || {};
  var COMPS = [];
  var COMP_INDEX = {};

  function mergeComp(c) {
    if (!c || !c.id || COMP_INDEX[c.id] != null) return;
    var ex = PHRASES[c.id] || {};
    var merged = {};
    for (var k in c) merged[k] = c[k];
    merged.aka = lowerUniq((c.aka || []).concat(ex.aka || []));
    merged.kw = lowerUniq((c.kw || []).concat(ex.kw || []));
    merged.vocab = lowerUniq((c.vocab || []).concat(ex.vocab || []));
    COMP_INDEX[merged.id] = COMPS.length;
    COMPS.push(merged);
  }

  (DATA.components || []).forEach(mergeComp);
  (V.components || []).forEach(mergeComp);

  var GLOSSARY = {};
  [DATA.glossary || {}, V.glossary || {}].forEach(function (g) {
    for (var k in g) GLOSSARY[String(k).toLowerCase()] = g[k];
  });

  /* ---------- text utils ---------- */

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/\bw\//g, "with ")
      .replace(/&/g, " and ")
      .replace(/[’']/g, "")
      .replace(/[^a-z0-9+#.\-\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* Filler words carry no component signal. They still count inside phrase
     matches, but never count toward coverage scoring. */
  var STOP = {};
  ("a an the to for of in on at is are am was were be been being i you he she it we they me my your our their this that these those " +
    "with and or but if then than so as from into by about over under up down out when while what which who how why where " +
    "do does did doing have has had will would should could can may might must just really very too also not no yes please thanks " +
    "want need like").split(" ").forEach(function (w) { STOP[w] = 1; });
  (V.stopwords || []).forEach(function (w) { STOP[w] = 1; });

  var GENERIC = {};
  ("box thing stuff kind sort type make create build add put get give show display using use little small big new app page screen " +
    "button click something anything someone some any").split(" ").forEach(function (w) { GENERIC[w] = 1; });
  (V.generic || []).forEach(function (w) { GENERIC[w] = 1; });

  /* ---------- normalizer rules (slang, texting, spelling variants) ---------- */

  var PHRASE_RULES = [];
  var WORD_RULES = {};
  (function () {
    (V.synonyms || []).forEach(function (pair) {
      if (!pair || pair.length < 2) return;
      var from = norm(pair[0]), to = norm(pair[1]);
      if (!from) return;
      if (from.indexOf(" ") !== -1) {
        PHRASE_RULES.push({ from: from, to: to, n: from.split(" ").length });
      } else {
        WORD_RULES[from] = to;
      }
    });
    PHRASE_RULES.sort(function (a, b) { return b.n - a.n || b.from.length - a.from.length; });
  })();

  function applyRules(s) {
    var t = s, i;
    for (i = 0; i < PHRASE_RULES.length; i++) {
      var r = PHRASE_RULES[i];
      if ((" " + t + " ").indexOf(" " + r.from + " ") !== -1) {
        t = (" " + t + " ").split(" " + r.from + " ").join(" " + r.to + " ").replace(/\s+/g, " ").trim();
      }
    }
    var ws = t.split(" "), out = [];
    for (i = 0; i < ws.length; i++) {
      var w = ws[i];
      if (!w) continue;
      var mapped = WORD_RULES[w];
      if (mapped != null) {
        if (mapped) out.push(mapped);
      } else {
        out.push(w);
      }
    }
    return out.join(" ").replace(/\s+/g, " ").trim();
  }

  function stem(w) {
    if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + "y";
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }

  function grams(str) {
    var t = " " + str + " ";
    var list = [], set = {};
    for (var i = 0; i < t.length - 2; i++) {
      var g = t.slice(i, i + 3);
      if (!set[g]) { set[g] = 1; list.push(g); }
    }
    return { list: list, set: set };
  }

  function diceSets(A, B) {
    if (!A || !B || !A.list.length || !B.list.length) return 0;
    var small = A.list, other = B.set, inter = 0;
    if (A.list.length > B.list.length) { small = B.list; other = A.set; }
    for (var i = 0; i < small.length; i++) if (other[small[i]]) inter++;
    return (2 * inter) / (A.list.length + B.list.length);
  }

  function canon(s, fix) {
    var t = norm(s);
    if (!t) return "";
    t = applyRules(t);
    if (!t) return "";
    if (fix) {
      var ws = t.split(" "), out = [];
      for (var i = 0; i < ws.length; i++) out.push(fixToken(ws[i]));
      t = out.join(" ");
    }
    return t.replace(/\s+/g, " ").trim();
  }

  /* ---------- free typo repair: one edit (insert/delete/substitute/swap) ---------- */

  var LEXICON = {};     /* word -> frequency weight across the library */
  var LEX_BY_LEN = {};  /* length -> [words] */
  var TYPO_CACHE = {};
  var KEEP = {};
  (V.keep || []).forEach(function (w) { KEEP[w] = 1; });

  function editDistance1(a, b) {
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, edits = 0;
    while (i < la && j < lb) {
      if (a.charAt(i) === b.charAt(j)) { i++; j++; continue; }
      edits++;
      if (edits > 1) return false;
      if (la === lb) {
        /* adjacent transposition counts as one edit */
        if (i + 1 < la && j + 1 < lb && a.charAt(i) === b.charAt(j + 1) && a.charAt(i + 1) === b.charAt(j)) {
          i += 2; j += 2;
        } else { i++; j++; }
      } else if (la > lb) {
        i++;
      } else {
        j++;
      }
    }
    if (j < lb || i < la) edits++;
    return edits <= 1;
  }

  function fixToken(w) {
    if (w.length < 4 || /\d/.test(w) || KEEP[w] || LEXICON[w]) return w;
    if (TYPO_CACHE[w] !== undefined) return TYPO_CACHE[w];
    var best = null, bestFreq = -1, tie = false;
    for (var d = -1; d <= 1; d++) {
      var bucket = LEX_BY_LEN[w.length + d];
      if (!bucket) continue;
      for (var i = 0; i < bucket.length; i++) {
        var cand = bucket[i];
        if (!editDistance1(w, cand)) continue;
        var f = LEXICON[cand];
        if (f > bestFreq) { best = cand; bestFreq = f; tie = false; }
        else if (f === bestFreq) tie = true;
      }
    }
    var res = best && !tie ? best : w;
    TYPO_CACHE[w] = res;
    return res;
  }

  /* ---------- per-component compiled vocabulary ---------- */

  var COMPILED = [];
  var TOKEN_SETS = {};

  function tokenSet(c) {
    if (TOKEN_SETS[c.id]) return TOKEN_SETS[c.id];
    var set = {};
    var all = [c.name].concat(c.aka || [], c.kw || [], c.vocab || []);
    for (var i = 0; i < all.length; i++) {
      var ws = canon(all[i], false).split(" ").filter(Boolean);
      for (var j = 0; j < ws.length; j++) {
        var w = stem(ws[j]);
        if (w.length > 1) set[w] = 1;
      }
    }
    TOKEN_SETS[c.id] = set;
    return set;
  }

  (function buildCompiled() {
    COMPS.forEach(function (c) {
      var seenA = {}, aka = [];
      [c.name].concat(c.aka || []).forEach(function (raw) {
        var n = canon(raw, false);
        if (!n || seenA[n]) return;
        seenA[n] = 1;
        aka.push({ raw: raw, norm: n, words: n.split(" "), grams: grams(n) });
      });
      var seenK = {}, kw = [];
      (c.kw || []).forEach(function (raw) {
        var n = canon(raw, false);
        if (!n || seenK[n]) return;
        seenK[n] = 1;
        kw.push({ raw: raw, norm: n, words: n.split(" "), grams: grams(n) });
      });
      var seenV = {}, vocab = [];
      (c.vocab || []).forEach(function (raw) {
        var n = canon(raw, false);
        if (!n || seenV[n]) return;
        seenV[n] = 1;
        vocab.push({ raw: raw, norm: n });
      });
      COMPILED.push({ c: c, aka: aka, kw: kw, vocab: vocab, tokenSet: tokenSet(c) });

      /* feed the typo lexicon: aliases count triple, keywords double, vocab once */
      function feed(entry, weight) {
        var ws = entry.norm.split(" ");
        var seen = {};
        for (var i = 0; i < ws.length; i++) {
          var w = ws[i];
          if (w.length < 4 || /\d/.test(w) || seen[w]) continue;
          seen[w] = 1;
          LEXICON[w] = (LEXICON[w] || 0) + weight;
        }
      }
      aka.forEach(function (e) { feed(e, 3); });
      kw.forEach(function (e) { feed(e, 2); });
      vocab.forEach(function (e) { feed(e, 1); });
    });
    Object.keys(LEXICON).forEach(function (w) {
      var n = w.length;
      (LEX_BY_LEN[n] || (LEX_BY_LEN[n] = [])).push(w);
    });
  })();

  function contentWords(qWords) {
    var out = [], seen = {};
    for (var i = 0; i < qWords.length; i++) {
      var w = stem(qWords[i]);
      if (w.length < 3 || STOP[w] || GENERIC[w] || seen[w]) continue;
      seen[w] = 1;
      out.push(w);
    }
    return out;
  }

  /* ---------- scoring ---------- */

  function bestWindow(ctx, entry) {
    var aw = entry.words;
    var n = aw.length;
    if (!n) return 0;
    var i, best = 0;
    if (n === 1) {
      for (i = 0; i < ctx.qGrams1.length; i++) {
        var d1 = diceSets(ctx.qGrams1[i], entry.grams);
        if (d1 > best) best = d1;
      }
      return best;
    }
    if (n > ctx.qWords.length) return 0;
    for (i = 0; i + n <= ctx.qWords.length; i++) {
      var key = i + ":" + n;
      var bg = ctx.win[key];
      if (!bg) {
        bg = grams(ctx.qWords.slice(i, i + n).join(" "));
        ctx.win[key] = bg;
      }
      var d = diceSets(bg, entry.grams);
      if (d > best) best = d;
    }
    return best;
  }

  function score(ctx, cc) {
    var qNorm = ctx.qNorm, pad = ctx.pad;
    var s = 0, hits = [], i, e;

    /* Curated local examples act as labeled training signals. Exact examples
       are strong; overlapping examples add a smaller nearest-neighbor vote. */
    var examples = (V.examples && V.examples[cc.c.id]) || [];
    for (i = 0; i < examples.length; i++) {
      var ex = canon(examples[i], true);
      if (ex && qNorm === ex) { s += 24; hits.push(examples[i]); }
      else if (ex && (pad.indexOf(" " + ex + " ") !== -1 || ex.indexOf(qNorm) !== -1)) {
        s += 8; hits.push(examples[i]);
      }
    }

    for (i = 0; i < cc.aka.length; i++) {
      e = cc.aka[i];
      if (qNorm === e.norm) {
        s += 30;
        hits.push(e.raw);
      } else if (pad.indexOf(" " + e.norm + " ") !== -1) {
        var idx = pad.indexOf(" " + e.norm + " ");
        var pos = 1 - idx / Math.max(1, pad.length);
        s += 11 + Math.min(7, e.words.length * 2) + pos * 4;
        hits.push(e.raw);
      }
    }

    for (i = 0; i < cc.kw.length; i++) {
      e = cc.kw[i];
      var kw = e.norm;
      if (pad.indexOf(" " + kw + " ") !== -1) {
        s += 3.4 + Math.min(8, (e.words.length - 1) * 2.4);
        hits.push(e.raw);
      } else if (kw.length >= 5 && qNorm.indexOf(kw) !== -1) {
        s += 1.8;
        hits.push(e.raw);
      }
    }

    var best = 0, bestTerm = "";
    for (i = 0; i < cc.aka.length; i++) {
      var sim = bestWindow(ctx, cc.aka[i]);
      if (sim > best) { best = sim; bestTerm = cc.aka[i].raw; }
    }
    s += best * 9;

    var cov = 0;
    for (var q = 0; q < ctx.qContent.length; q++) {
      if (cc.tokenSet[ctx.qContent[q]]) cov++;
    }
    s += Math.min(12, cov * 4);

    for (i = 0; i < cc.vocab.length; i++) {
      e = cc.vocab[i];
      if (e.norm.length > 3 && qNorm.indexOf(e.norm) !== -1) { s += 1.5; hits.push(e.raw); }
    }

    return { score: s, hits: uniq(hits), fuzzy: best, fuzzyTerm: bestTerm, coverage: cov };
  }

  function confidence(s) {
    return 1 - Math.exp(-s / 15);
  }

  /* ---------- analyze ---------- */

  function analyze(query) {
    var qNorm = canon(query, true);
    var qWords = qNorm ? qNorm.split(" ").filter(Boolean) : [];
    var ctx = {
      qNorm: qNorm,
      qWords: qWords,
      pad: " " + qNorm + " ",
      qContent: contentWords(qWords),
      win: {},
      qGrams1: qWords.map(grams)
    };

    var scored = [];
    for (var i = 0; i < COMPILED.length; i++) {
      var cc = COMPILED[i];
      var r = score(ctx, cc);
      scored.push({
        component: cc.c,
        score: r.score,
        confidence: confidence(r.score),
        hits: r.hits,
        coverage: r.coverage,
        fuzzy: r.fuzzy
      });
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.component.name.localeCompare(b.component.name);
    });

    /* If an overlay is nearly tied with a leaf control, the overlay is the
       thing being built — the control is something inside it. */
    if (scored.length > 1 && scored[0].component.cat !== "Overlay") {
      for (var p = 1; p < Math.min(scored.length, 5); p++) {
        if (
          scored[p].component.cat === "Overlay" &&
          scored[p].score >= scored[0].score * 0.85 &&
          scored[p].score >= 12
        ) {
          var moved = scored.splice(p, 1)[0];
          scored.unshift(moved);
          break;
        }
      }
    }

    var top = scored[0];
    var confident = !!top && top.score >= 7.5;

    var candidates = scored.slice(0, 6).map(function (x) {
      return {
        id: x.component.id,
        name: x.component.name,
        cat: x.component.cat,
        confidence: x.confidence,
        score: x.score,
        hits: x.hits
      };
    });

    var secondary = [];
    var threshold = Math.max(16, top.score * 0.82);
    for (var j = 1; j < scored.length && secondary.length < 2; j++) {
      var sc = scored[j];
      if (sc.score < threshold) continue;
      if (sc.component.cat !== top.component.cat || sc.score >= top.score * 0.92) {
        secondary.push(sc.component);
      }
    }

    return {
      query: query,
      normalized: ctx.qNorm,
      primary: top.component,
      primaryScore: top.score,
      confidence: top.confidence,
      confident: confident,
      candidates: candidates,
      secondary: secondary,
      hits: top.hits,
      coverage: top.coverage
    };
  }

  /* ---------- token estimate ---------- */

  function estimateTokens(text) {
    var parts = String(text).match(/[A-Za-z]+|[0-9]+|[^\sA-Za-z0-9]+/g) || [];
    var t = 0;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (/^[A-Za-z]+$/.test(p)) t += Math.max(1, Math.ceil(p.length / 4));
      else if (/^[0-9]+$/.test(p)) t += Math.max(1, Math.ceil(p.length / 3));
      else if (/^\s+$/.test(p)) t += 1;
      else t += Math.max(1, Math.ceil(p.length / 2));
    }
    return Math.max(1, Math.round(t));
  }

  /* ---------- compile ---------- */

  function compile(query, opts) {
    opts = opts || {};
    var a = analyze(query);

    if (opts.forceId && COMP_INDEX[opts.forceId] != null) {
      var forced = COMPS[COMP_INDEX[opts.forceId]];
      a.primary = forced;
      a.confident = true;
      a.confidence = 1;
      a.hits = ["manual override"];
      a.secondary = [];
    }

    var c = a.primary;

    /* Honest fallback: don't dress a gibberish or unknown request up as a
       confident spec. Emit a tight generic prompt instead. */
    if (!a.confident) {
      var said = String(query).trim().replace(/\s+/g, " ").slice(0, 300);
      var fb = [
        "ROLE: staff-level frontend engineer. Return production code only. No preamble, no restating the task.",
        "",
        'TASK: Build this UI: "' + said + '"',
        "",
        "APPROACH",
        "- Infer the closest standard UI pattern first; name it in a one-line comment at the top of the component.",
        "- Use the project's existing framework, styling and language conventions. Zero new runtime dependencies.",
        "- Ship a complete, typed, composable component — not a sketch.",
        "",
        "REQUIREMENTS",
        "- Semantic elements, keyboard operable, screen-reader correct, visible focus.",
        "- Cover empty, loading, error and overflow states.",
        "- Respect prefers-reduced-motion in every transition.",
        "",
        "DONE WHEN",
        "- Works keyboard-only, at 320px and 1440px, with zero console warnings."
      ];
      var fbPrompt = fb.join("\n");
      return {
        analysis: a,
        prompt: fbPrompt,
        tokens: estimateTokens(fbPrompt),
        inputTokens: estimateTokens(query),
        fallback: true
      };
    }

    var out = [];

    out.push("ROLE: staff-level frontend engineer. Return production code only. No preamble, no restating the task, no explanation unless asked.");
    out.push("");
    out.push("TASK: Implement " + c.name + " (" + c.cat + ") — " + c.intent + ".");
    out.push("SCOPE: stack-agnostic. Use whatever framework, styling and language the project already uses; match its conventions. Zero new runtime dependencies.");
    out.push("");
    out.push("API");
    c.api.forEach(function (x) { out.push("- " + x); });
    out.push("");
    out.push("STATE MACHINE");
    out.push("- " + c.states.join(" -> "));
    out.push("");
    out.push("BEHAVIOR");
    c.behavior.forEach(function (x) { out.push("- " + x); });
    out.push("");
    out.push("ACCESSIBILITY");
    c.a11y.forEach(function (x) { out.push("- " + x); });
    out.push("");
    out.push("EDGE CASES");
    c.edges.forEach(function (x) { out.push("- " + x); });
    out.push("");

    if (a.secondary.length) {
      out.push("COMPOSE WITH");
      a.secondary.forEach(function (s) {
        out.push("- " + s.name + ": " + s.intent + ". " + s.behavior.slice(0, 2).join("; ") + ".");
      });
      out.push("");
    }

    out.push("TERMINOLOGY");
    out.push("- Use these exact terms in identifiers, types and comments: " + c.vocab.join(", ") + ".");
    out.push("");
    out.push("CONSTRAINTS");
    out.push("- No `any`, no non-null assertions, no index signatures to dodge typing.");
    out.push("- No `useEffect` for derived state; derive during render.");
    out.push("- Composable primitives over one monolith; controlled + uncontrolled where sensible.");
    out.push("- Respect prefers-reduced-motion in every transition.");
    out.push("");
    out.push("DONE WHEN");
    c.done.forEach(function (x) { out.push("- " + x); });

    var prompt = out.join("\n").replace(/\n{3,}/g, "\n\n").trim();

    return {
      analysis: a,
      prompt: prompt,
      tokens: estimateTokens(prompt),
      inputTokens: estimateTokens(query)
    };
  }

  function uniq(arr) {
    var seen = {}, out = [];
    for (var i = 0; i < arr.length; i++) {
      var k = String(arr[i]).toLowerCase();
      if (!seen[k]) { seen[k] = 1; out.push(arr[i]); }
    }
    return out;
  }

  function glossaryFor(term) {
    var key = String(term).toLowerCase();
    if (GLOSSARY[key]) return GLOSSARY[key];
    var keys = Object.keys(GLOSSARY);
    for (var i = 0; i < keys.length; i++) if (keys[i].indexOf(key) !== -1) return GLOSSARY[keys[i]];
    return "";
  }

  function stats() {
    var aliases = 0, phrasings = 0;
    COMPS.forEach(function (c) {
      aliases += (c.aka || []).length;
      phrasings += (c.aka || []).length + (c.kw || []).length;
    });
    return {
      components: COMPS.length,
      aliases: aliases,
      phrasings: phrasings,
      terms: Object.keys(GLOSSARY).length,
      synonyms: (V.synonyms || []).length
    };
  }

  window.PrompterEngine = {
    analyze: analyze,
    compile: compile,
    estimateTokens: estimateTokens,
    glossaryFor: glossaryFor,
    stats: stats,
    components: COMPS,
    normalize: function (s) { return canon(s, true); }
  };
})();
