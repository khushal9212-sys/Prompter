# PROMPTER

Vague UI request in. Dense, expert-level build prompt out. One box, one button, no settings.

The model never has to "search" for what you meant. The engine resolves your plain-language description to the canonical UI pattern, then emits the spec an AI coding model needs in a single shot: API surface, state machine, behavior, accessibility, edge cases, exact terminology, constraints, done-when. Compiling breaks a pane of spec glass and drops you on the output scene.

## Run

No build, no install, no dependencies.

- Double-click `index.html`, or
- `npm start` → http://localhost:4173

Shareable state: `/?q=your+request` pre-fills and compiles on load.

## How it works

1. **Resolve** — `engine.js` scores all 92 patterns against your words using:
   - exact / contained aliases (e.g. "drawer" → Sheet, "snackbar" → Toast)
   - multi-word keyword phrases people actually type ("pops up from the bottom", "asks are you sure")
   - vocabulary coverage of the meaningful words in your request
   - stemmed trigram fuzzy matching for typos and variants
   - an overlay-preference rule so "a modal with a date picker" resolves to Modal, with Date Picker composed in
2. **Compile** — emits one framework-agnostic prompt. No stack is assumed; it tells the model to use the project's existing framework, styling and language. Nothing is tailored to a specific AI vendor.
3. **Fallback** — if nothing crosses the confidence line, you get an honest "Unmapped" state and a tight generic prompt instead of a fake spec. Closest guesses, when any exist, are one click away to force a full spec.
4. **Unmapped? Bring your own key (optional)** — only on an Unmapped result can you plug in an OpenAI-compatible endpoint (OpenAI, OpenRouter, Groq, local Ollama, or custom). Key, model and endpoint stay in your browser's `localStorage`; normal requests never call it. The model picks a pattern id, then the local compiler builds the full spec.
5. **Alternates** — click any alternate to override the match and recompile.
6. **Next scene** — compiling moves you from the input scene to a full-screen output scene via a canvas shatter-glass reveal (~1.2s). "Edit prompt" or `Esc` returns to the input with your text intact. Reduced-motion users get an instant scene swap.

Token counts are BPE-style estimates, not tokenizer verdicts.

## Files

| File | Role |
| --- | --- |
| `index.html` | Shell |
| `styles.css` | Interface |
| `data.js` | Ontology — 92 components + 166-term glossary |
| `engine.js` | Resolver + prompt compiler |
| `shatter.js` | Canvas shatter-glass scene transition (zero deps, WebAudio crack) |
| `app.js` | UI wiring, scenes, history, copy, URL state |
| `test.js` | Regression suite (`npm test`) |
| `server.js` | Zero-dependency static server |

## Add a pattern

Append an object to `components` in `data.js`:

```js
{
  id: "kebab-case-id",
  name: "Canonical Name",
  cat: "Overlay | Navigation | Input | Data | Feedback | Layout | Media | Pattern | Auth",
  aka: ["words people call it"],
  kw: ["phrases people type, in their own bad english"],
  intent: "one-line expert definition",
  api: ["props / slots / options"],
  states: ["state-a", "state-b"],
  behavior: ["interaction + timing rules"],
  a11y: ["roles, focus, announcements"],
  edges: ["what breaks in production"],
  vocab: ["expert terms to use verbatim"],
  done: ["acceptance checks"]
}
```

Then run `npm test` — the data validator checks required fields, unique ids and categories.
