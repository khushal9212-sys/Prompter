/* Regression tests: node test.js */
global.window = {};
require("./data.js");
require("./engine.js");

const E = window.PrompterEngine;
const D = window.PROMPTER_DATA;

const cases = [
  ["box that slides out from the right side when i click a button", "sheet"],
  ["a thing that pops up in the middle and asks are you sure", "alert-dialog"],
  ["little box that pops up next to the button with filter options", "popover"],
  ["message at the bottom that says saved and goes away", "toast"],
  ["table with rows and columns i can sort and search", "data-table"],
  ["list that loads more when i scroll down", "infinite-scroll"],
  ["when i hover a user show their profile card", "hover-card"],
  ["drag cards between columns like trello", "kanban"],
  ["i want a search bar that shows suggestions as i type", "combobox"],
  ["calendar where i pick start and end date for booking", "date-range"],
  ["upload image by dragging it into a box", "file-drop"],
  ["6 digit code boxes for sms verification", "otp"],
  ["big number cards on my dashboard with percent up down", "stat"],
  ["menu on the left that collapses", "sidebar"],
  ["steps at the top for a multi step checkout form", "stepper"],
  ["custom scrollbar inside a panel", "scroll-area"],
  ["show a loading circle while fetching", "spinner"],
  ["i want to crop my profile photo before upload", "cropper"],
  ["rich text editor with bold and italic buttons", "wysiwyg"],
  ["dark mode switch with sun and moon", "theme-toggle"],
  ["the whole page goes dark and shows a spinner while saving", "loading-overlay"],
  ["right click menu with actions", "context-menu"],
  ["press cmd k to search everything", "command-palette"],
  ["pinterest style grid with cards of different heights", "masonry"],
  ["two panels with a divider i can drag to resize", "split-pane"],
  ["nested replies under a comment", "comments"],
  ["month view with events on days", "calendar"],
  ["a sidebar layout for admin dashboard with header", "dashboard-shell"],
  ["a small label showing unread count", "badge"],
  ["chart of sales over time", "chart"],
  ["tooltip on an icon when i hover", "tooltip"],
  ["a popup that walks me through the app first time", "tour"],
  ["copy code button that says copied", "copy-button"],
  ["login form with email and password", "login"],
  ["list of files in folders i can expand", "tree"],
  ["image carousel with next prev arrows", "carousel"],
  ["toggle between two options like ios", "segmented-control"],
  ["input that auto grows when i type more lines", "textarea"],
  ["show progress bar for file upload", "progress"],
  ["empty page with illustration when there is no data", "empty-state"],
  ["sidebar with links to sections on this page", "toc"],
  ["a box that pops up from the bottom of the phone and i can drag down", "bottom-sheet"],
  ["a wizard for onboarding with next and back", "stepper"],
  ["sortable list i can drag to reorder", "drag-sort"],
  ["data grid with sticky header and column resize", "data-table"],
  ["a banner at the top of the form saying error", "alert"],
  ["a modal that has a form inside and a date picker", "modal"],
  ["loading skeleton grey boxes", "skeleton"],
  ["a switch to turn notifications on off", "switch"],
  ["a rating with 5 stars", "rating"],
  ["video player with play pause and a timeline", "video-player"],
  ["pick a hex color from a color wheel", "color-picker"],
  ["quantity field with plus minus buttons", "number-input"],
  ["pick a time for my appointment hour and minute", "time-picker"],
  ["footer with links and copyright at the bottom of the page", "footer"],
  ["big headline at the top of the landing page with a call to action", "hero"],
  ["three pricing plans with monthly yearly toggle", "pricing-table"],
  ["profile page with cover image and avatar", "profile-header"],
  ["bell icon with a list of notifications", "notification-center"],
  ["cookie consent at the bottom with accept and reject", "cookie-banner"],
  ["sidebar navigation", "sidebar"],
  ["nav bar at the top", "navbar"],
  ["breadcrumb trail", "breadcrumbs"],
  ["pagination with page numbers", "pagination"],
  ["checkboxes to tick multiple", "checkbox"],
  ["radio buttons to pick one", "radio"],
  ["dropdown select with options", "select"],
  ["file upload with dropzone", "file-drop"],
  ["a dialog box", "modal"],
  ["a drawer", "sheet"],
  ["a popover", "popover"],
  ["a tooltip", "tooltip"],
  ["a data table", "data-table"],
  ["accordion faq", "accordion"],
  ["breadcrumb", "breadcrumbs"],
  ["lightbox gallery for images", "lightbox"],
  ["infinite scroll", "infinite-scroll"],
  ["rich text editor", "wysiwyg"],
  ["markdown preview", "markdown"],
  ["code diff view", "diff-viewer"],
  ["calendar", "calendar"],
  ["modal", "modal"],
  ["toast", "toast"]
];

let pass = 0;
const fails = [];
for (const [q, expected] of cases) {
  const a = E.analyze(q);
  if (a.primary.id === expected && a.confident) pass++;
  else fails.push(`"${q}" -> ${a.primary.id} (${Math.round(a.confidence * 100)}%) expected ${expected}`);
}

const validCats = new Set(["Overlay", "Navigation", "Input", "Data", "Feedback", "Layout", "Media", "Pattern", "Auth"]);
const dataErrors = [];
const ids = new Set();
for (const c of D.components) {
  if (ids.has(c.id)) dataErrors.push("duplicate id " + c.id);
  ids.add(c.id);
  for (const f of ["name", "cat", "intent"]) if (!c[f]) dataErrors.push(c.id + " missing " + f);
  if (!validCats.has(c.cat)) dataErrors.push(c.id + " bad cat " + c.cat);
  for (const f of ["aka", "kw", "api", "states", "behavior", "a11y", "edges", "vocab", "done"]) {
    if (!Array.isArray(c[f]) || !c[f].length) dataErrors.push(c.id + " empty " + f);
  }
}

/* prompt contract */
const r = E.compile("a search bar that shows suggestions as i type");
const promptChecks = {
  sections: ["ROLE:", "TASK:", "SCOPE:", "API", "STATE MACHINE", "BEHAVIOR", "ACCESSIBILITY", "EDGE CASES", "TERMINOLOGY", "CONSTRAINTS", "DONE WHEN"]
    .every((s) => r.prompt.includes(s)),
  agnostic: r.prompt.includes("stack-agnostic"),
  noStackPicker: !/React 19|Tailwind|TypeScript strict|Next\.js/.test(r.prompt),
  tokens: r.tokens > 100 && r.tokens < 900
};

let fallbackCount = 0;
for (const q of ["asdkjhasd qwe zzz", "up down vote arrows", "quantum flux capacitor"]) {
  if (E.compile(q).fallback) fallbackCount++;
}
const fallbackOk = fallbackCount === 3;

const forced = E.compile("a dialog box", { forceId: "sheet" });
const forceOk = forced.analysis.primary.id === "sheet" && !forced.fallback;

const comp = E.compile("a modal that has a form inside and a date picker");
const composeOk = comp.analysis.primary.id === "modal" && comp.prompt.includes("COMPOSE WITH") && comp.prompt.includes("Date Picker");

console.log(`\nMATCHING  ${pass}/${cases.length}`);
if (fails.length) console.log(fails.map((f) => "  FAIL " + f).join("\n"));
console.log(`DATA      ${dataErrors.length ? "FAIL\n  " + dataErrors.join("\n  ") : "ok"} (${D.components.length} components, ${Object.keys(D.glossary).length} glossary terms)`);
console.log("PROMPT    " + JSON.stringify(promptChecks));
console.log("FALLBACK  " + (fallbackOk ? "ok" : "FAIL"));
console.log("FORCE     " + (forceOk ? "ok" : "FAIL"));
console.log("COMPOSE   " + (composeOk ? "ok" : "FAIL"));

const bad = fails.length || dataErrors.length || Object.values(promptChecks).some((v) => !v) || !fallbackOk || !forceOk || !composeOk;
process.exit(bad ? 1 : 0);
