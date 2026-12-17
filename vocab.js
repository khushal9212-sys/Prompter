/* PROMPTER — free local brain vocabulary library.
   Zero model, zero key, zero network. engine.js merges this with data.js on load:
   slang/typo/Hinglish normalizer, extra canonical patterns, and phrase batches. */
window.PROMPTER_VOCAB = {
  version: 1,

  /* ---------- normalizer rules (applied to BOTH queries and library phrases) ---------- */
  synonyms: [
    /* texting + abbreviations */
    ["u", "you"], ["ur", "your"], ["urs", "yours"], ["pls", "please"], ["plz", "please"], ["plis", "please"], ["plez", "please"],
    ["thx", "thanks"], ["thnx", "thanks"], ["tnx", "thanks"], ["thanx", "thanks"],
    ["msg", "message"], ["msgs", "messages"], ["txt", "text"], ["pic", "photo"], ["pics", "photos"],
    ["picture", "photo"], ["pictures", "photos"], ["img", "image"], ["imgs", "images"],
    ["pfp", "profile photo"], ["dp", "profile photo"],
    ["btn", "button"], ["btns", "buttons"], ["chk", "check"], ["pwd", "password"], ["passcode", "password"],
    ["usr", "user"], ["uname", "username"], ["notif", "notification"], ["notifs", "notifications"],
    ["prefs", "preferences"], ["bday", "birthday"], ["appt", "appointment"], ["appts", "appointments"],
    ["ppl", "people"], ["thru", "through"], ["tho", "though"], ["coz", "because"], ["cuz", "because"], ["cos", "because"],
    ["wanna", "want to"], ["gonna", "going to"], ["gotta", "got to"], ["lemme", "let me"], ["gimme", "give me"],
    ["dunno", "do not know"], ["kinda", "kind of"], ["sorta", "sort of"], ["outta", "out of"], ["hafta", "have to"],
    ["asap", "as soon as possible"], ["b4", "before"], ["2day", "today"], ["2moro", "tomorrow"],
    ["nd", "and"], ["abt", "about"], ["bcz", "because"], ["bcoz", "because"], ["becoz", "because"], ["wid", "with"],
    ["dis", "this"], ["dat", "that"], ["wat", "what"], ["wen", "when"], ["hw", "how"], ["wht", "what"],
    ["dont", "do not"], ["doesnt", "does not"], ["isnt", "is not"], ["arent", "are not"], ["cant", "can not"],
    ["wont", "will not"], ["didnt", "did not"], ["shouldnt", "should not"], ["wouldnt", "would not"], ["couldnt", "could not"],
    ["thats", "that is"], ["theres", "there is"], ["whats", "what is"], ["lets", "let us"],
    ["im", "i am"], ["ive", "i have"], ["youre", "you are"], ["ya", "you"], ["yep", "yes"], ["yup", "yes"], ["nope", "no"],
    ["kk", "okay"], ["alright", "okay"], ["tbh", "honestly"], ["imo", "i think"],

    /* compound spellings */
    ["drop down", "dropdown"], ["drop-down", "dropdown"], ["scroll bar", "scrollbar"], ["side bar", "sidebar"],
    ["nav bar", "navbar"], ["nav bar", "navbar"], ["tool tip", "tooltip"], ["pop over", "popover"], ["check box", "checkbox"],
    ["bottom sheet", "bottomsheet"], ["bottom nav", "bottomnav"], ["date picker", "datepicker"], ["date range", "daterange"],
    ["time picker", "timepicker"], ["color picker", "colorpicker"], ["multi select", "multiselect"], ["multi-select", "multiselect"],
    ["file drop", "filedrop"], ["drag and drop", "drag drop"], ["drag drop", "dragdrop"], ["auto complete", "autocomplete"],
    ["rich text", "richtext"], ["mark down", "markdown"], ["command palette", "commandpalette"], ["context menu", "contextmenu"],
    ["hover card", "hovercard"], ["empty state", "emptystate"], ["split pane", "splitpane"], ["sticky header", "stickyheader"],
    ["page footer", "pagefooter"], ["cookie banner", "cookiebanner"], ["tag input", "taginput"], ["number input", "numberinput"],
    ["otp input", "otpinput"], ["search box", "searchbox"], ["search bar", "searchbar"], ["loading overlay", "loadingoverlay"],
    ["error boundary", "errorboundary"], ["aspect frame", "aspectframe"], ["code editor", "codeeditor"], ["diff viewer", "diffviewer"],
    ["video player", "videoplayer"], ["audio player", "audioplayer"], ["image cropper", "imagecropper"], ["password strength", "passwordstrength"],
    ["social auth", "socialauth"], ["pricing table", "pricingtable"], ["profile header", "profileheader"], ["notification center", "notificationcenter"],

    /* British -> American spelling */
    ["colour", "color"], ["colours", "colors"], ["coloured", "colored"], ["colouring", "coloring"],
    ["centre", "center"], ["centred", "centered"], ["centres", "centers"], ["grey", "gray"], ["greys", "grays"],
    ["favourite", "favorite"], ["favourites", "favorites"], ["behaviour", "behavior"], ["behaviours", "behaviors"],
    ["organisation", "organization"], ["organise", "organize"], ["personalised", "personalized"], ["personalise", "personalize"],
    ["customise", "customize"], ["customisable", "customizable"], ["optimise", "optimize"], ["optimised", "optimized"],
    ["licence", "license"], ["catalogue", "catalog"], ["labelled", "labeled"], ["labelling", "labeling"],
    ["cancelled", "canceled"], ["cancelling", "canceling"], ["modelling", "modeling"], ["travelling", "traveling"],
    ["analyse", "analyze"], ["defence", "defense"], ["dialogue", "dialog"], ["programme", "program"],
    ["realise", "realize"], ["recognise", "recognize"], ["apologise", "apologize"], ["authorised", "authorized"],
    ["minimise", "minimize"], ["maximise", "maximize"], ["utilise", "utilize"], ["metre", "meter"], ["litre", "liter"],
    ["fibre", "fiber"], ["tyre", "tire"], ["cheque", "check"], ["neighbour", "neighbor"], ["honour", "honor"],
    ["humour", "humor"], ["jewellery", "jewelry"], ["italicise", "italicize"], ["normalise", "normalize"],
    ["visualise", "visualize"], ["emphasis", "emphasis"],

    /* commonly misspelled UI words */
    ["recieve", "receive"], ["seperate", "separate"], ["definately", "definitely"], ["adress", "address"],
    ["calender", "calendar"], ["carosel", "carousel"], ["carousal", "carousel"], ["carusel", "carousel"],
    ["accordian", "accordion"], ["sidbar", "sidebar"], ["navbr", "navbar"], ["nabvar", "navbar"],
    ["modle", "modal"], ["modla", "modal"], ["toastr", "toast"], ["toaset", "toast"], ["tooltiop", "tooltip"],
    ["drowpdown", "dropdown"], ["dropdwon", "dropdown"], ["checkbxo", "checkbox"], ["radoi", "radio"],
    ["sldier", "slider"], ["slidre", "slider"], ["paginaton", "pagination"], ["paginaton", "pagination"],
    ["skelton", "skeleton"], ["spiner", "spinner"], ["spinre", "spinner"], ["loadign", "loading"],
    ["notificaton", "notification"], ["notifiction", "notification"], ["avater", "avatar"], ["avtar", "avatar"],
    ["bagde", "badge"], ["badg", "badge"], ["wysiwig", "wysiwyg"], ["wysiwyg", "wysiwyg"], ["masnry", "masonry"],
    ["lightbx", "lightbox"], ["kaban", "kanban"], ["kanabn", "kanban"], ["trello", "trello"],
    ["colapsible", "collapsible"], ["colapse", "collapse"], ["expnad", "expand"], ["acordion", "accordion"],
    ["breadcrums", "breadcrumbs"], ["breadcrumbs", "breadcrumbs"], ["paginaton", "pagination"], ["throbbber", "throbber"],

    /* Hinglish -> English (bad-English friendly) */
    ["banao", "make"], ["bana", "make"], ["banaao", "make"], ["banade", "make"], ["banwana", "make"],
    ["chahiye", "want"], ["chaiye", "want"], ["chahiya", "want"], ["dikhao", "show"], ["dikha", "show"],
    ["dikhe", "show"], ["dikhta", "show"], ["dikhti", "show"], ["dikhna", "show"],
    ["kholo", "open"], ["khol", "open"], ["kholne", "open"], ["khule", "open"], ["khul", "open"], ["khulta", "open"], ["khulti", "open"],
    ["band", "close"], ["bandh", "close"], ["bnd", "close"], ["upar", "top"], ["uper", "top"], ["oopar", "top"],
    ["neeche", "bottom"], ["niche", "bottom"], ["nich", "bottom"], ["nicho", "bottom"],
    ["andar", "inside"], ["bahar", "outside"], ["baahar", "outside"], ["beech", "middle"], ["bich", "middle"],
    ["seedha", "straight"], ["sidha", "straight"], ["aage", "next"], ["peeche", "back"], ["piche", "back"],
    ["saath", "with"], ["sath", "with"], ["liye", "for"], ["jab", "when"], ["tab", "then"], ["aur", "and"],
    ["lekin", "but"], ["kyunki", "because"], ["matlab", "meaning"], ["yaani", "meaning"], ["jaisa", "like"], ["jaise", "like"],
    ["wala", ""], ["wali", ""], ["wale", ""], ["ka", ""], ["ki", ""], ["ke", ""], ["ko", ""], ["se", ""], ["par", ""],
    ["ek", "a"], ["yeh", "this"], ["ye", "this"], ["woh", "that"], ["wo", "that"], ["kuch", "something"], ["sab", "all"],
    ["bahut", "very"], ["zyada", "more"], ["abhi", "now"], ["phir", "then"], ["fir", "then"],
    ["karo", "do"], ["kar", "do"], ["karna", "do"], ["kare", "do"], ["kro", "do"], ["kriye", "do"], ["kijiye", "do"],
    ["dena", "give"], ["dijiye", "give"], ["lena", "take"], ["lijiye", "take"], ["rakho", "keep"], ["rakh", "keep"],
    ["ho", ""], ["hai", ""], ["hain", ""], ["hua", ""], ["hui", ""], ["hoga", ""], ["hogi", ""],
    ["raha", ""], ["rahi", ""], ["rahe", ""], ["gaya", ""], ["gayi", ""], ["diya", ""], ["liya", ""], ["milta", ""], ["mile", ""],
    ["chalu", "on"], ["batao", "tell"], ["bata", "tell"], ["samjhao", "explain"], ["samjha", "explain"],
    ["dalo", "put"], ["daal", "put"], ["dal", "put"], ["lagao", "add"], ["lagana", "add"], ["laga", "add"],
    ["hatana", "remove"], ["hatao", "remove"], ["hata", "remove"], ["badlo", "change"], ["badal", "change"], ["badla", "change"],
    ["chuno", "choose"], ["chun", "choose"], ["chuna", "choose"], ["likho", "write"], ["likh", "write"],
    ["padho", "read"], ["padh", "read"], ["suno", "listen"], ["sun", "listen"], ["chalao", "play"], ["chala", "play"],
    ["roko", "stop"], ["ruko", "stop"], ["ghuma", "rotate"], ["ghumaao", "rotate"], ["kheencho", "drag"], ["kheench", "drag"],
    ["khicho", "drag"], ["khich", "drag"], ["dikhao", "show"], ["dhundo", "find"], ["dhundo", "find"], ["khojo", "find"],
    ["jo", ""], ["bhi", ""], ["toh", ""], ["na", ""], ["warna", ""], ["wapas", "back"], ["wapis", "back"],
    ["sirf", "only"], ["bina", "without"], ["aap", "you"], ["tum", "you"], ["mujhe", "me"], ["hume", "us"], ["hum", "we"],
    ["mera", "my"], ["meri", "my"], ["apna", "my"], ["apni", "my"], ["kis", "which"], ["kya", "what"], ["kaise", "how"], ["kahan", "where"]
  ],

  /* ---------- filler words that carry no component signal ---------- */
  stopwords: [
    "doing", "done", "having", "being", "been", "were", "was", "am", "are", "is", "be",
    "the", "this", "that", "these", "those", "there", "here", "where", "when", "while", "what", "which", "who", "whom", "whose", "why", "how",
    "and", "or", "but", "if", "then", "than", "so", "as", "from", "into", "by", "about", "over", "under", "up", "down", "out", "off",
    "with", "within", "without", "onto", "upon", "across", "along", "around", "between", "before", "after", "during", "through",
    "each", "every", "both", "either", "neither", "such", "own", "same", "other", "another", "some", "many", "much", "more", "most", "few", "less", "least",
    "again", "further", "once", "now", "just", "really", "very", "too", "also", "not", "no", "yes", "please", "thanks", "thank",
    "want", "wants", "wanted", "need", "needs", "needed", "like", "likes", "would", "should", "could", "can", "may", "might", "must", "will", "shall",
    "have", "has", "had", "do", "does", "did", "i", "me", "my", "mine", "we", "us", "our", "ours", "you", "your", "yours", "he", "him", "his", "she", "her", "hers", "it", "its", "they", "them", "their", "theirs",
    "something", "anything", "nothing", "everything", "someone", "anyone", "everyone", "thing", "things", "stuff", "kind", "sort", "type",
    "a", "an", "of", "to", "for", "in", "on", "at", "is", "get", "got", "give", "put", "make", "use", "using", "used", "able", "let", "lets"
  ],

  /* words that are too vague to count as component signal */
  generic: [
    "box", "little", "small", "big", "large", "new", "old", "nice", "cool", "clean", "simple", "modern", "pretty", "good", "best", "basic",
    "app", "application", "web", "website", "site", "page", "screen", "view", "layout", "interface", "ui", "ux", "component", "widget", "element",
    "feature", "functionality", "part", "piece", "area", "section", "place", "somewhere", "somehow", "basically", "literally", "maybe", "actually",
    "really", "just", "main", "whole", "full", "top", "bottom", "left", "right", "side", "corner", "middle", "center", "inside", "outside",
    "show", "shows", "showing", "display", "displaying", "create", "create", "build", "add", "click", "clicking", "clicked", "press", "presses",
    "open", "opens", "opening", "close", "closes", "closing", "appear", "appears", "appearing", "pop", "pops", "popping", "slide", "slides", "sliding",
    "user", "users", "i", "my", "when", "where", "that", "which", "with", "like", "style", "styled", "looking", "looks", "design", "thing", "something"
  ],

  /* words protected from the one-edit typo repair (valid terms one edit from another word) */
  keep: [
    "fab", "otp", "toc", "kpi", "wysiwyg", "oauth", "gdpr", "kanban", "trello", "ios", "ui", "ux", "faq", "cta", "kbd", "cmd",
    "toast", "modal", "sheet", "drawer", "popover", "tooltip", "lightbox", "carousel", "accordion", "masonry", "skeleton", "spinner", "bubble",
    "badge", "avatar", "navbar", "sidebar", "menubar", "stepper", "pagination", "breadcrumbs", "timeline", "combobox", "checkbox", "radio",
    "slider", "switch", "select", "textarea", "multiselect", "datepicker", "datepicker", "markdown", "wysiwyg", "cropper", "lightbox",
    "tooltip", "popover", "hovercard", "dropdown", "autocomplete", "autosuggest", "multiselect", "fileupload", "dropzone", "otpinput",
    "range", "chart", "sparkline", "kanban", "calendar", "comment", "comments", "profile", "pricing", "hero", "footer", "header",
    "filter", "search", "rating", "stars", "stepper", "pager", "modal", "dialog", "alert", "snackbar", "banner", "cookie", "consent",
    "page", "pages", "link", "links", "menu", "menus", "list", "lists", "card", "cards", "form", "forms", "field", "fields", "input",
    "button", "buttons", "icon", "icons", "label", "labels", "chip", "chips", "tag", "tags", "grid", "row", "rows", "cell", "cells",
    "data", "table", "tables", "column", "columns", "scroll", "scrollbar", "upload", "download", "preview", "image", "images", "photo",
    "photos", "video", "videos", "audio", "music", "sound", "file", "files", "folder", "folders", "tree", "code", "diff", "text", "rich",
    "bold", "italic", "underline", "strike", "quote", "heading", "color", "colour", "picker", "number", "quantity", "time", "clock",
    "hour", "minute", "month", "week", "day", "days", "today", "year", "years", "login", "logout", "signin", "signup", "register",
    "password", "email", "username", "account", "social", "google", "github", "apple", "facebook", "twitter", "signature", "captcha",
    "verify", "verification", "emoji", "emojis", "transfer", "mega", "megamenu", "refresh", "pull", "contact", "message", "messages",
    "comment", "reply", "replies", "thread", "chat", "typing", "online", "offline", "status", "error", "errors", "warning", "success",
    "info", "notice", "notification", "notifications", "announcement", "callout", "progress", "loading", "loader", "overlay", "busy",
    "empty", "feedback", "rating", "review", "reviews", "vote", "votes", "like", "heart", "share", "copy", "clipboard", "qr", "scan",
    "shortcut", "shortcuts", "hotkey", "hotkeys", "theme", "dark", "light", "mode", "toggle", "tabs", "tab", "panel", "panels",
    "pane", "panes", "split", "resize", "resizable", "divider", "handle", "drag", "drop", "sortable", "sort", "reorder", "move",
    "swipe", "touch", "gesture", "mobile", "phone", "desktop", "tablet", "responsive", "sticky", "fixed", "floating", "anchor",
    "position", "placement", "collision", "viewport", "overflow", "ellipsis", "truncate", "clamp", "wrap", "lines", "line", "clamp"
  ],

  /* ---------- extra glossary terms for the new patterns ---------- */
  glossary: {
    "authentication": "Verifying who a user is before granting access (login, signup, OTP, captcha).",
    "session": "The server-side or token record that keeps a user logged in across requests.",
    "csrf": "Cross-site request forgery — an attack prevented by pairing state-changing requests with a per-session token.",
    "rate limiting": "Capping how many attempts or requests a client can make in a time window (OTP, login, resend).",
    "resend cooldown": "A countdown before another verification code or email can be requested, preventing spam.",
    "one-time code": "A short-lived secret sent to a phone or email that is valid for a single verification.",
    "audio element": "The native HTML audio surface with play/pause, seek, volume and time-readout controls.",
    "waveform": "A visual amplitude-over-time representation of audio, often interactive for seeking.",
    "scrubber": "A draggable progress control that moves playback position across a timeline.",
    "emoji picker": "A searchable, categorised grid of emoji with skin-tone variants and recents.",
    "transfer": "Moving items between a source list and a target list via selection, double-click or drag.",
    "mega menu": "A wide multi-column dropdown that reveals grouped navigation links from a top-level item.",
    "floating action button": "A circular, elevated primary-action button anchored to a corner of the viewport.",
    "speed dial": "A cluster of secondary actions that expand from a floating action button.",
    "pull to refresh": "A touch gesture where pulling past the top of a scrollable list reveals a refresh indicator and triggers reload.",
    "overscroll": "The visual response when scrolling past the content edge; suppressed or styled to avoid browser bounce.",
    "contact form": "A structured set of fields (name, email, message) with validation, spam protection and a submit state.",
    "honeypot": "A hidden form field that humans leave blank but bots tend to fill, used as lightweight spam defence.",
    "captcha": "A challenge designed to distinguish humans from automated submissions.",
    "signature pad": "A pointer-driven canvas that captures handwritten strokes as vector paths and rasterises an export.",
    "pressure": "Pointer pressure (0–1) available on pen/touch input, usable for stroke width variation.",
    "bezier": "A smooth curve defined by control points, used to render or simplify signature strokes.",
    "code block": "A read-only or editable monospaced region with syntax highlighting, optional line numbers and copy control."
  }
};

/* Reviewed, labeled request examples for offline nearest-example matching.
   Keep these short and pattern-specific so the local engine learns intent. */
window.PROMPTER_VOCAB.examples = {
  modal: ["show a blocking dialog in the center", "open a popup over the page"],
  sheet: ["slide a drawer in from the right", "open a side panel over content"],
  "bottom-sheet": ["drag a panel up from the bottom on mobile", "swipe up a bottom drawer"],
  "alert-dialog": ["ask me to confirm before deleting", "show a confirmation popup with cancel"],
  popover: ["open a small panel beside the clicked button", "show filter options next to the trigger"],
  tooltip: ["explain an icon when i hover it", "show a hint on hover"],
  toast: ["show a message that disappears after saving", "temporary success message at bottom"],
  alert: ["show an error banner above the form", "inline warning message"],
  accordion: ["expand faq answers when clicked", "collapsible question and answer rows"],
  tabs: ["switch between content panels with tabs", "tab navigation for settings sections"],
  combobox: ["search options and pick a suggestion while typing", "autocomplete dropdown for locations"],
  select: ["choose one option from a dropdown", "native style option picker"],
  checkbox: ["tick several choices from a list", "multi select options with checkboxes"],
  radio: ["select exactly one plan from choices", "radio choices for delivery method"],
  switch: ["toggle notifications on or off", "on off control for a preference"],
  textarea: ["text field that grows to fit multiple lines", "multiline expanding input"],
  "number-input": ["quantity control with plus and minus", "increment decrement number field"],
  "date-picker": ["pick a date from a calendar popup", "choose one date for appointment"],
  "date-range": ["select check in and check out dates", "choose start and end dates"],
  "time-picker": ["choose an appointment time", "select hours and minutes"],
  "file-drop": ["drag files into an upload area", "drop an image to upload"],
  otp: ["enter a six digit verification code", "sms code boxes with auto advance"],
  "data-table": ["sort and filter rows in a data grid", "table with resizable columns"],
  pagination: ["move through result pages with numbered links", "next previous page controls"],
  "infinite-scroll": ["load more cards when scrolling to the bottom", "endless feed that fetches more"],
  kanban: ["drag tasks between workflow columns", "trello style board with cards"],
  calendar: ["monthly calendar showing events on dates", "agenda with events by day"],
  chart: ["plot revenue over time as a line chart", "dashboard graph of sales"],
  carousel: ["swipe through photos with next and previous", "image slider with arrow controls"],
  "drag-sort": ["reorder items by dragging them", "sortable list with drag handles"],
  skeleton: ["show gray placeholder blocks while loading", "content loading shimmer"],
  spinner: ["show a circular loader during fetch", "loading indicator while waiting"],
  "empty-state": ["illustration and message when there are no results", "blank list guidance with create action"],
  progress: ["show upload percentage progress", "progress bar for a long task"],
  sidebar: ["collapsible navigation rail on the left", "left menu that can be collapsed"],
  navbar: ["top navigation bar with site links", "header menu across the top"],
  breadcrumbs: ["show the current page path hierarchy", "home slash category slash item navigation"],
  stepper: ["checkout wizard with next and back steps", "show progress through onboarding stages"],
  "command-palette": ["press control k to search and run actions", "keyboard shortcut opens command search"],
  "context-menu": ["right click an item to show actions", "custom menu on right mouse click"],
  "theme-toggle": ["switch between dark and light appearance", "sun moon button for color theme"],
  login: ["sign in form with email and password", "login page with forgot password"],
  "cookie-banner": ["ask visitors to accept or reject cookies", "consent bar fixed at bottom"],
  "pricing-table": ["compare three subscription plans", "monthly yearly pricing cards"],
  hero: ["landing page headline with call to action", "large intro section with signup button"],
  footer: ["bottom section with copyright and links", "site footer with social links"],
  rating: ["let users rate with five stars", "interactive star review input"],
  "copy-button": ["copy code and show copied feedback", "clipboard button for snippet"]
};

/* Additional pattern wording reviewed from the public Spectrum UI catalog.
   These map catalog component concepts onto Prompter's framework-neutral patterns. */
var spectrumExamples = {
  alert: ["animated alert message", "dismissible animated notification banner"],
  card: ["animated card that lifts on hover", "tilt card with depth effect"],
  sheet: ["drawer that slides into view", "animated side drawer panel"],
  chart: ["animated svg chart with transitions", "chart that animates when data changes"],
  switch: ["animated toggle switch", "switch control with smooth on off animation"],
  textarea: ["textarea that grows as i type", "autosizing multiline text field"],
  avatar: ["stack several overlapping user avatars", "avatar group with overflow count"],
  "date-picker": ["pick date and time in one control", "datetime picker for scheduling"],
  slider: ["select a lower and upper value range", "dual handle range slider"],
  rating: ["face emoji rating scale", "react to a post with emoji choices"],
  "text-input": ["input with label that floats above text", "floating label text field"],
  "alert-dialog": ["hold a button down to confirm a dangerous action", "press and hold to confirm delete"],
  lightbox: ["preview an image in an overlay", "open a large image preview"],
  combobox: ["type to filter and choose an input suggestion", "searchable input model picker"],
  "keyboard-shortcuts": ["display a keyboard key shortcut", "show the key combination hint"],
  progress: ["loading button that shows progress", "progress bar with a numeric value"],
  multiselect: ["select multiple items from searchable options", "multiple selector with removable chips"],
  stepper: ["multi step form with progress and next button", "form wizard with several steps"],
  "notification-center": ["notification bell with unread count", "bell opens a list of alerts"],
  "dropdown-menu": ["profile menu opens from avatar", "account dropdown with menu actions"],
  "number-input": ["quantity stepper with increment and decrement", "number field with plus minus controls"],
  "copy-button": ["share button for copying a link", "copy shareable url and show feedback"],
  toast: ["undo pill appears after deleting", "temporary undo action after removal"],
  badge: ["status badge with a colored state", "small event badge with date and status"],
  checkbox: ["task checkbox with completed state", "check off a task in a list"]
};
Object.keys(spectrumExamples).forEach(function (id) {
  window.PROMPTER_VOCAB.examples[id] = (window.PROMPTER_VOCAB.examples[id] || []).concat(spectrumExamples[id]);
});

/* React Bits free Components catalogue examples: https://reactbits.dev/c/components.
   These names are training phrases for Prompter's existing offline patterns;
   the React Bits package itself is not loaded by the app. */
var reactBitsExamples = {
  carousel: ["Circular Carousel", "Flex Carousel", "Infinite Spiral", "Depth Carousel", "Drift Wall", "Circular Gallery", "Dome Gallery", "Flying Posters", "React Bits Carousel"],
  slider: ["Morph Slider", "Elastic Slider"],
  "text-input": ["Curved Input"],
  accordion: ["Accordion Gallery"],
  button: ["Specular Button", "button with a shiny highlight that follows my pointer"],
  select: ["Option Wheel", "wheel that lets me spin through choices"],
  sidebar: ["Line Sidebar"],
  "virtual-list": ["Animated List"],
  navbar: ["Bubble Menu", "Card Nav", "Pill Nav", "Staggered Menu", "Gooey Nav", "Flowing Menu", "Infinite Menu"],
  dock: ["Dock", "floating app icons that magnify when i hover"],
  "responsive-grid": ["Magic Bento", "Chroma Grid"],
  card: ["Holo Card", "Reflective Card", "Tilted Card", "Fluid Glass", "Glass Surface", "Pixel Card", "Spotlight Card", "Border Glow", "Decay Card", "Card Swap", "Bounce Cards", "Scroll Stack", "Stack", "Lanyard", "Profile Card", "Glass Icons"],
  tree: ["Folder"],
  "model-viewer": ["Model Viewer", "interactive 3d product preview with a soft shadow"],
  stat: ["Counter", "animated number counter"],
  masonry: ["Masonry"],
  stepper: ["Stepper"]
};
Object.keys(reactBitsExamples).forEach(function (id) {
  window.PROMPTER_VOCAB.examples[id] = (window.PROMPTER_VOCAB.examples[id] || []).concat(reactBitsExamples[id]);
});

/* ================= extra canonical patterns (merged into the 92) ================= */

window.PROMPTER_VOCAB.components = [
  {
    id: "signup", name: "Signup Form", cat: "Auth",
    intent: "Create an account with validation, password rules and a clear submit state",
    aka: ["register form", "create account", "registration form", "sign up form", "new account form", "join form"],
    kw: ["create an account", "sign up", "register", "confirm password", "password requirements", "already have an account", "terms and conditions", "full name email password"],
    vocab: ["autocomplete", "aria-describedby", "aria-invalid", "rate limiting", "csrf"],
    api: ["onSubmit(values: SignupValues): Promise<Session>", "validateField(name: string): FieldError | null", "passwordRules(value: string): RuleResult[]", "onSignIn(): void"],
    states: ["idle", "validating", "submitting", "error", "success"],
    behavior: [
      "Validate on blur and re-validate on change after the first error; never block typing.",
      "Show a live password-requirement checklist instead of a single vague error.",
      "Keep email and name filled after a failed submit; never echo the password.",
      "Disable submit only while submitting, not while the form is invalid."
    ],
    a11y: ["Each field has a persistent label and aria-describedby linking hint or error.", "Focus the first invalid field on submit.", "Errors announced through a live region."],
    edges: ["Email already registered maps to the email field.", "Network failure keeps input and offers retry.", "Paste into confirm-password field works."],
    done: ["Account can be created by keyboard only.", "Duplicate email and weak password states are handled inline.", "Submit can be triggered once, no double-post."]
  },
  {
    id: "banner", name: "Banner", cat: "Feedback",
    intent: "Persistent, dismissible inline announcement or warning tied to page context",
    aka: ["announcement bar", "callout", "inline banner", "info bar", "notice bar", "alert banner", "site banner", "sticky notice"],
    kw: ["at the top of the page", "dismissible message", "warning bar", "maintenance notice", "announcement strip", "important notice", "takes full width", "can close it"],
    vocab: ["role=status", "aria-live", "dismiss layer", "landmark"],
    api: ["props: { tone: 'info' | 'success' | 'warning' | 'danger', dismissible: boolean, onDismiss?(): void, action?: ReactNode }"],
    states: ["visible", "dismissed"],
    behavior: [
      "Render at the top of the content region, in flow or sticky per variant.",
      "Dismiss hides the banner and remembers the choice for that banner id.",
      "Tone maps to icon, border and subtle background, never colour alone.",
      "Optional action renders as a text link button after the message."
    ],
    a11y: ["Warning and danger use role=alert; info uses role=status.", "Dismiss button has an accessible label naming the banner.", "Text contrast passes AA on every tone."],
    edges: ["Long text wraps without pushing the dismiss button off-screen.", "Dismissing a sticky banner does not jump scroll position.", "Only one tone is applied at a time."],
    done: ["All four tones look distinct without relying on colour alone.", "Banner can be dismissed by keyboard.", "Layout holds at 320px."]
  },
  {
    id: "audio-player", name: "Audio Player", cat: "Media",
    intent: "Play, pause, seek and adjust volume of an audio clip with a scrubber",
    aka: ["audio player", "sound player", "music player", "mp3 player", "voice player", "audio controls", "podcast player"],
    kw: ["play pause button", "volume slider", "audio timeline", "listen to audio", "play sound", "skip forward", "time elapsed", "waveform"],
    vocab: ["audio element", "scrubber", "waveform", "aria-valuetext", "pointer capture"],
    api: ["src: string", "onTimeUpdate(currentTime: number, duration: number): void", "seek(seconds: number): void", "setVolume(level: number): void"],
    states: ["idle", "loading", "playing", "paused", "ended", "error"],
    behavior: [
      "Play/pause toggles the underlying audio element; seeking updates the current time immediately.",
      "Scrubber supports pointer drag and arrow-key seeking by fixed steps.",
      "Volume control includes a mute toggle and remembers the last non-zero level.",
      "Show loading feedback while buffering and an inline retry on playback error."
    ],
    a11y: ["Play/pause is a labelled button with aria-pressed.", "Scrubber is a slider with aria-valuemin, aria-valuemax, aria-valuenow and aria-valuetext.", "Keyboard can seek, change volume and toggle mute."],
    edges: ["Duration unavailable before metadata loads shows a disabled scrubber.", "Audio fails to load shows an error message.", "Seeking beyond metadata clamps to duration."],
    done: ["Audio plays, pauses and seeks by mouse, touch and keyboard.", "Volume and mute persist across play cycles.", "Time display updates every second or faster."]
  },
  {
    id: "model-viewer", name: "Model Viewer", cat: "Media",
    intent: "Interactive 3D product preview that frames a model above a soft ground shadow",
    aka: ["3d model viewer", "product model viewer", "interactive 3d viewer", "react bits model viewer", "floating 3d product"],
    kw: ["spin a product in 3d", "drag to rotate a 3d model", "3d object floating over a shadow", "interactive product preview", "zoom and rotate the model", "show a 3d product model"],
    vocab: ["orbit controls", "model framing", "ground shadow", "gltf", "glb", "reduced motion"],
    api: ["model: string", "alt: string", "initialCameraPosition", "enableZoom", "enableRotate", "onLoad", "onError"],
    states: ["loading", "ready", "interacting", "error"],
    behavior: [
      "Frame the complete model in the available viewport and keep it above a soft ground shadow.",
      "Allow pointer and touch drag to rotate the model; allow zoom only when enabled.",
      "Show a clear loading state while the model loads and an actionable fallback on failure.",
      "Pause idle motion while the user interacts and disable it when reduced motion is requested."
    ],
    a11y: ["Provide an accessible label and useful text alternative for the model.", "Expose rotate and zoom controls to keyboard users when available.", "Do not make essential product information available only through motion."],
    edges: ["Slow or failed model download", "Small mobile viewport", "Very large or off-center model", "Touch drag versus page scroll", "WebGL unavailable"],
    done: ["Model stays framed at desktop and mobile sizes.", "Loading and failure states remain understandable.", "Rotation and zoom work with pointer, touch and keyboard controls."]
  },
  {
    id: "button", name: "Button", cat: "Input",
    intent: "A clear, keyboard-friendly control that triggers one action",
    aka: ["specular button", "shiny button", "action button", "react bits button"],
    kw: ["button with a shiny highlight that follows my pointer", "button with a reflective light effect", "button that triggers an action"],
    vocab: ["disabled state", "loading state", "focus-visible", "pointer feedback"],
    api: ["type: button|submit|reset", "disabled?: boolean", "loading?: boolean", "onClick(): void"],
    states: ["idle", "hovered", "focused", "pressed", "disabled", "loading"],
    behavior: ["Use a native button and keep its action clear from its label.", "Show hover and pressed feedback without moving surrounding content.", "Keep the control operable and visibly focused by keyboard.", "Respect reduced-motion settings for any light or transition effect."],
    a11y: ["Use a native button with an accessible name.", "Do not rely on colour or hover alone to communicate state.", "Keep visible keyboard focus and a usable touch target."],
    edges: ["Long labels", "Disabled and loading states", "High-contrast mode", "Reduced motion"],
    done: ["Action works by pointer and keyboard.", "Focus and state remain visible.", "The button does not shift layout when pressed or loading."]
  },
  {
    id: "dock", name: "App Dock", cat: "Navigation",
    intent: "A compact row of app shortcuts anchored to an edge, with icons that enlarge near the pointer",
    aka: ["dock", "app dock", "application dock", "icon dock", "react bits dock"],
    kw: ["floating app icons that magnify when i hover", "row of app icons at the bottom that grows near my mouse", "mac style app launcher bar", "floating dock with shortcut icons"],
    vocab: ["dock magnification", "roving tabindex", "active destination", "reduced motion"],
    api: ["items: DockItem[]", "orientation: horizontal|vertical", "magnification?: number", "onSelect(id: string): void"],
    states: ["idle", "hovered", "focused", "active"],
    behavior: ["Keep shortcuts in a compact row and enlarge nearby icons smoothly on pointer hover.", "Make every destination reachable by keyboard and touch, without requiring hover.", "Keep labels available to explain icon-only shortcuts.", "Reduce or remove magnification when reduced motion is requested."],
    a11y: ["Give each shortcut an accessible name.", "Use navigation semantics when the items change location.", "Provide keyboard focus and active-destination state."],
    edges: ["Small screens", "Long shortcut labels", "Touch devices without hover", "Reduced motion"],
    done: ["All shortcuts work by mouse, keyboard and touch.", "The dock stays within the viewport.", "Icon labels and active state are understandable without animation."]
  },
  {
    id: "emoji-picker", name: "Emoji Picker", cat: "Input",
    intent: "Searchable categorised emoji grid that inserts a chosen emoji into a field",
    aka: ["emoji picker", "emoji selector", "emoji menu", "smiley picker", "emoticon picker", "emoji chooser", "emoji popup"],
    kw: ["pick an emoji", "smiley face", "emoji grid", "search emojis", "recent emojis", "skin tone", "react with emoji", "emoji categories"],
    vocab: ["roving tabindex", "typeahead", "aria-selected", "live region", "scrollbar-gutter"],
    api: ["onSelect(emoji: string): void", "recentEmojis: string[]", "search(query: string): EmojiResult[]", "categories: EmojiCategory[]"],
    states: ["closed", "open", "searching", "empty"],
    behavior: [
      "Open in a popover anchored to the trigger, closing on outside click or Escape.",
      "Arrow keys move a roving highlight through the grid; Enter inserts and keeps or closes per setting.",
      "Recent emojis and skin-tone variants are stored locally in the browser.",
      "Search filters by name and keyword, showing a no-results state when nothing matches."
    ],
    a11y: ["Grid uses listbox/grid roles with aria-activedescendant tracking the highlighted emoji.", "Each emoji has an accessible name, not just the glyph.", "Live region announces the selected emoji."],
    edges: ["Return focus to the trigger when closed.", "Very wide emoji list is virtualised or paged.", "Search with no matches shows a clear message."],
    done: ["Emoji can be found by search and inserted with keyboard only.", "Recents persist across reloads.", "Picker fits at 320px."]
  },
  {
    id: "transfer-list", name: "Transfer List", cat: "Input",
    intent: "Move selected items between two side-by-side lists with search and bulk actions",
    aka: ["transfer list", "dual list", "two list picker", "move items between lists", "shuttle list", "transfer box", "assign list"],
    kw: ["move to right", "move to left", "two boxes side by side", "add or remove items", "permissions list", "choose permissions", "left list right list", "transfer between lists"],
    vocab: ["roving tabindex", "aria-selected", "aria-controls", "live region", "contrast ratio"],
    api: ["items: TransferItem[]", "value: { left: string[]; right: string[] }", "onChange(next: TransferValue): void", "renderItem?(item: TransferItem): ReactNode"],
    states: ["idle", "some-selected", "all-moved", "empty"],
    behavior: [
      "Each list has its own search filter, select-all toggle and empty state.",
      "Move-right and move-left move only selected items in one action and preserve order.",
      "Double-click moves a single item immediately; counts update in the list headers.",
      "Header shows how many items are on each side and how many are selected."
    ],
    a11y: ["Both lists expose listbox roles with aria-selected and accessible labels.", "Move buttons are disabled until selection exists and remain reachable by keyboard.", "Selection changes announced in a live region."],
    edges: ["All items moved leaves an empty-state row on the source side.", "Filtering hides selected items; selection state is preserved.", "Duplicate ids are rejected or de-duplicated."],
    done: ["Items move both directions by mouse, touch and keyboard.", "Search and select-all work independently per side.", "Counts and button states stay in sync."]
  },
  {
    id: "mega-menu", name: "Mega Menu", cat: "Navigation",
    intent: "Wide multi-column navigation dropdown revealing grouped links from a top-level item",
    aka: ["mega menu", "wide dropdown menu", "multi column menu", "mega navigation", "mega dropdown", "big menu panel"],
    kw: ["many columns of links", "groups of links", "hover to open", "large dropdown", "navigation panel", "shop menu with categories", "columns of links"],
    vocab: ["aria-haspopup", "aria-expanded", "menubar", "focus trap", "outside-click", "inert"],
    api: ["items: MegaMenuGroup[]", "openOn: 'hover' | 'click'", "onNavigate(href: string): void"],
    states: ["closed", "open", "hover-intent"],
    behavior: [
      "Open on click or after hover intent; close on Escape, outside click or focus leaving the panel.",
      "Moving horizontally between top-level triggers switches panels without closing the menu.",
      "Panel spans the header width with grouped columns, headings and optional featured links.",
      "Arrow keys move through links; Home and End jump within a column."
    ],
    a11y: ["Top-level buttons expose aria-expanded and aria-controls.", "Panel is a landmark-free menu list with labelled groups.", "Escape closes and returns focus to the trigger."],
    edges: ["Long link lists scroll inside the panel.", "Hover-open is disabled on touch devices.", "Closing does not leave focus trapped in a hidden panel."],
    done: ["Menu opens, switches groups and closes entirely by keyboard.", "Columns collapse gracefully on mobile.", "Hover intent delay prevents accidental flicker."]
  },
  {
    id: "fab", name: "Floating Action Button", cat: "Navigation",
    intent: "Persistent circular primary action button anchored to a viewport corner, with optional speed dial",
    aka: ["floating action button", "fab", "floating button", "plus button in corner", "speed dial", "floating plus", "round button bottom right"],
    kw: ["bottom right corner", "fab with actions", "expands into buttons", "fixed round button", "create button floating", "floating action menu", "mini buttons around plus"],
    vocab: ["safe-area inset", "aria-haspopup", "roving tabindex", "prefers-reduced-motion", "contrast ratio"],
    api: ["icon: ReactNode", "label: string", "onClick(): void", "actions?: { icon: ReactNode; label: string; onClick(): void }[]"],
    states: ["closed", "open", "item-focus"],
    behavior: [
      "Button stays fixed above content with safe-area padding on mobile.",
      "When actions exist it opens a speed dial stack with staggered transition.",
      "Escape and outside click close the dial and return focus to the main button.",
      "Never overlap the bottom edge of content or the mobile keyboard."
    ],
    a11y: ["Main button has an accessible name and aria-expanded when it controls a dial.", "Speed-dial items are reachable in DOM order with visible labels.", "Reduced motion removes stagger animation."],
    edges: ["Only one FAB per screen.", "Dial opens upward near the bottom edge.", "Long labels wrap or truncate without shifting the button."],
    done: ["FAB stays anchored while scrolling.", "Dial actions work by keyboard and touch.", "Focus order and Escape behaviour are correct."]
  },
  {
    id: "pull-to-refresh", name: "Pull to Refresh", cat: "Pattern",
    intent: "Touch pull-down gesture at the top of a scrollable list that reveals a refresh indicator and reloads",
    aka: ["pull to refresh", "pull down to refresh", "swipe down to reload", "pull down refresh", "drag down to refresh", "refresh on pull"],
    kw: ["pull down at top", "pull the list down", "swipe down to reload", "refresh spinner at top", "drag down to reload", "touch pull refresh"],
    vocab: ["pointer capture", "rubber-band", "touch-action", "prefers-reduced-motion", "aria-busy"],
    api: ["onRefresh(): Promise<void>", "threshold?: number", "isRefreshing: boolean", "children: ReactNode"],
    states: ["idle", "pulling", "armed", "refreshing", "done"],
    behavior: [
      "Only engage when the scroll container is at scrollTop 0 and the pointer moves downward.",
      "Resist pull distance with a rubber-band curve and arm at a clear threshold.",
      "Release while armed triggers onRefresh and holds the indicator until the promise settles.",
      "Ignore mostly-horizontal or multi-touch gestures and release pointer capture on end."
    ],
    a11y: ["Provide an equivalent visible refresh button for keyboard and screen-reader users.", "Indicator exposes aria-busy and a live status while refreshing.", "Motion is suppressed under prefers-reduced-motion."],
    edges: ["Refresh rejection shows an error state and resets the indicator.", "Starting a refresh while one is running is ignored.", "Mouse drag on desktop is optional and must not select text."],
    done: ["Pull gesture refreshes reliably on touch and is disabled where unsupported.", "Scroll position restores after refresh.", "Keyboard users can refresh via an explicit control."]
  },
  {
    id: "contact-form", name: "Contact Form", cat: "Pattern",
    intent: "Name, email and message form with validation, spam protection and clear delivery feedback",
    aka: ["contact form", "contact us form", "get in touch form", "message us form", "enquiry form", "support form", "send us a message"],
    kw: ["name email message", "how can we help", "send message form", "contact page form", "enquiry", "feedback form", "leave a message", "message box with email"],
    vocab: ["sanitization", "autocomplete", "honeypot", "aria-invalid", "aria-describedby", "rate limiting"],
    api: ["onSubmit(values: ContactValues): Promise<{ ok: boolean }>", "validateField(name: string): FieldError | null", "captchaToken?: string"],
    states: ["idle", "submitting", "sent", "error"],
    behavior: [
      "Validate name, email format and message length on blur and on submit.",
      "Include a visually hidden honeypot field; bots filling it are silently dropped.",
      "Sanitise every field before rendering or sending; never render raw HTML from the message.",
      "Show an inline success panel with a way to send another message."
    ],
    a11y: ["Every field has a label, and errors are linked by aria-describedby.", "Focus moves to the error summary or first invalid field on submit.", "Success announcement uses a live region."],
    edges: ["Preserve message text when the request fails.", "Double-submit prevented while sending.", "Pasted newlines in the message are preserved."],
    done: ["Valid submission reaches the handler once.", "Validation errors are announced and focusable.", "Honeypot blocks obvious bot submissions."]
  },
  {
    id: "captcha", name: "Captcha", cat: "Auth",
    intent: "Human-verification challenge widget with refresh, accessibility alternative and verified state",
    aka: ["captcha", "human verification", "i am not a robot", "security check", "anti bot check", "verify you are human", "robot check"],
    kw: ["are you human", "verify human", "not a robot", "security question", "refresh captcha", "challenge box", "prove you are human", "anti spam check"],
    vocab: ["rate limiting", "aria-live", "aria-busy", "aria-invalid", "contrast ratio"],
    api: ["onVerify(token: string): void", "onExpire(): void", "refresh(): void", "status: 'idle' | 'verifying' | 'verified' | 'expired' | 'error'"],
    states: ["idle", "verifying", "verified", "expired", "error"],
    behavior: [
      "Render the challenge in a bordered box with a clear label and status text.",
      "Verify asynchronously, disable resubmission while pending and announce the result.",
      "Provide refresh and an accessible alternative that does not rely on audio or image only.",
      "Reset the widget when verification expires or the form is resubmitted."
    ],
    a11y: ["The widget is operable by keyboard and announces its state changes.", "An accessible alternative challenge is always available.", "Error messages include instructions, not just failure."],
    edges: ["Expired token blocks submit until re-verified.", "Network failure offers retry without losing form state.", "Refreshing clears any previous token."],
    done: ["Verified token is passed to the form exactly once.", "Refresh and expiry paths work.", "Keyboard and screen-reader users can complete verification."]
  },
  {
    id: "signature-pad", name: "Signature Pad", cat: "Input",
    intent: "Pointer-driven canvas for drawing a signature with clear, undo and export controls",
    aka: ["signature pad", "signature box", "draw signature", "sign here", "digital signature", "signature canvas", "e signature"],
    kw: ["draw with mouse or finger", "sign name", "signature line", "clear signature", "sign document", "write signature", "scribble to sign"],
    vocab: ["pointer capture", "bezier", "pressure", "devicePixelRatio", "aria-label", "prefers-reduced-motion"],
    api: ["onChange(empty: boolean): void", "clear(): void", "undo(): void", "toDataURL(type?: string): string"],
    states: ["empty", "drawing", "signed"],
    behavior: [
      "Scale the canvas backing store by devicePixelRatio and redraw strokes crisply on resize.",
      "Use pointer events with pointer capture; track pressure when available for stroke width.",
      "Smooth strokes with quadratic curves and store them as vector paths for undo.",
      "Clear and undo are separate buttons; export as PNG data URL on submit."
    ],
    a11y: ["Canvas has role=img with a descriptive label and instructions.", "An alternative typed-name or upload fallback is offered.", "Buttons are keyboard reachable and labelled."],
    edges: ["Resizing the window preserves existing strokes by re-rendering paths.", "Touch scrolling is prevented only over the canvas while drawing.", "Clearing resets the signed state and triggers onChange."],
    done: ["Signature draws smoothly with mouse, touch and pen.", "Undo, clear and export all work.", "Canvas stays sharp on high-DPI screens."]
  },
  {
    id: "code-block", name: "Code Block", cat: "Media",
    intent: "Monospaced code region with syntax highlighting, optional line numbers and a copy button",
    aka: ["code block", "code snippet", "code box", "code sample", "syntax highlighted block", "copyable code", "code panel"],
    kw: ["show code with colors", "line numbers", "copy code button", "highlighted code", "snippet with copy", "monospaced code", "code with language label"],
    vocab: ["tokenization", "sanitization", "aria-label", "live region", "hunk"],
    api: ["code: string", "language?: string", "showLineNumbers?: boolean", "highlightLines?: number[]"],
    states: ["idle", "copied", "wrap"],
    behavior: [
      "Tokenise code into spans with escaping first; never inject raw HTML.",
      "Line numbers are decorative and excluded from copied text; copy copies the raw code only.",
      "Horizontal scroll for long lines, with optional wrap toggle.",
      "Copy button confirms with a short live-region message and resets after two seconds."
    ],
    a11y: ["Copy button has an accessible name and announces success.", "Line numbers are aria-hidden; code is read as text.", "Code region is focusable so keyboard users can scroll it."],
    edges: ["Unknown language falls back to plain monospace.", "Empty code renders a placeholder without crashing.", "Trailing newlines and tabs are preserved exactly."],
    done: ["Copy copies the exact original code.", "Highlighting never executes or trusts code input.", "Long lines scroll without breaking layout."]
  }
];

/* ---------------- phrase batches: colloquial, bad-English, Hinglish, typos ---------------- */
window.PROMPTER_VOCAB.phrases = {
  modal: {
    aka: [
      "box in the middle of the screen", "popup in the center", "window that blocks the page", "centered dialog with a close button",
      "pop up that darkens the background", "dialog jo beech me khule", "popup jo screen ke beech me aaye", "form in a popup window",
      "window that opens on top of the page", "center popup with overlay"
    ],
    kw: ["center of screen", "background dimmed", "dark overlay behind", "close on escape", "blocks clicking the page", "popup window in middle", "dialog in middle", "modal pop up"]
  },
  sheet: {
    aka: [
      "panel that slides in from the side", "drawer that opens from the right", "side panel that slides over the page", "cart drawer that slides out",
      "panel from left side", "side se khulne wala panel", "drawer jo side se slide ho", "slide out panel for filters", "side drawer with close button",
      "panel that comes in from the edge"
    ],
    kw: ["slides in from side", "from the right edge", "from the left edge", "side drawer panel", "slides over content", "closes with x", "side panel overlay", "drawer from edge"]
  },
  "bottom-sheet": {
    aka: [
      "panel that slides up from the bottom of the phone", "bottom drawer that drags up", "sheet that comes up from bottom", "mobile action sheet at bottom",
      "half screen panel from bottom", "neeche se upar aane wala panel", "bottom se slide hone wala box", "bottom sheet with drag handle",
      "box that pops up from bottom of screen", "swipe up panel with options"
    ],
    kw: ["slides up from bottom", "drags down to close", "half height sheet", "bottom of the screen", "swipe down to dismiss", "panel from bottom edge", "bottom drawer mobile", "drag handle at top"]
  },
  popover: {
    aka: [
      "small floating box next to the button", "little panel that opens beside the button", "popup attached to a button", "box that appears under the button when clicked",
      "floating card anchored to the trigger", "button ke paas khulne wala chhota box", "button ke side me popup", "panel that points at the button",
      "small popup with filter options next to button", "anchored box that closes when i click outside"
    ],
    kw: ["next to the trigger", "beside the button", "anchored to button", "click to open small panel", "floating box with arrow", "attached popup", "little panel with filters", "closes on outside click"]
  },
  tooltip: {
    aka: [
      "small text that shows on hover", "little label when i hover the icon", "bubble with explanation on hover", "hover text above the button",
      "hint that appears when mouse over", "icon pe hover karne par text", "hover karne pe chhota label", "help bubble for an icon",
      "little black box that explains on hover", "text bubble that follows the cursor"
    ],
    kw: ["on mouse hover", "hover hint", "explains the icon", "small text bubble", "appears above the element", "short help text", "shows for two seconds", "arrow pointing at element"]
  },
  "dropdown-menu": {
    aka: [
      "menu that drops down when i click the button", "list of options under the button", "three dots menu with actions", "kebab menu with edit and delete",
      "button that opens a list of actions", "menu jo button ke neeche khule", "dropdown menu with items", "click to see menu options",
      "small menu with copy and delete", "action menu that closes after picking"
    ],
    kw: ["list of options", "three dots", "click button opens menu", "menu with edit delete", "chevron dropdown", "actions menu", "closes when i pick one", "arrow keys move through menu"]
  },
  "context-menu": {
    aka: [
      "menu that opens on right click", "right click options menu", "context menu at the mouse pointer", "secondary click menu on a file",
      "menu where i right click", "right click karne pe menu", "right click popup with options", "menu that follows the cursor position",
      "long press menu on touch", "desktop style right click menu"
    ],
    kw: ["right click", "secondary click", "menu at cursor", "long press", "opens where i clicked", "context options", "right click on row", "menu at pointer"]
  },
  "command-palette": {
    aka: [
      "search everything with ctrl k", "command palette like vs code", "press cmd k to jump", "quick actions search popup",
      "spotlight style search menu", "cmd k se search wala box", "keyboard shortcut search popup", "search all commands and pages",
      "launcher search box with shortcuts", "quick switcher popup with fuzzy search"
    ],
    kw: ["press ctrl k", "press cmd k", "search everything", "quick actions", "jump to page", "fuzzy search commands", "spotlight search", "command launcher"]
  },
  toast: {
    aka: [
      "small message that pops up and disappears", "message at bottom that says saved", "temporary notification in the corner", "snackbar that auto hides",
      "small alert that goes away after a few seconds", "neeche message jo thodi der me gayab ho jaye", "saved message that fades away", "little popup saying copied",
      "notification toast at top right", "quick message that vanishes automatically"
    ],
    kw: ["says saved", "disappears after", "auto hide message", "bottom corner notification", "temporary popup message", "few seconds then gone", "success message toast", "copied notification"]
  },
  "alert-dialog": {
    aka: [
      "are you sure confirmation popup", "delete confirmation dialog", "warning before deleting", "confirm dialog with yes and no buttons",
      "popup asking are you sure you want to delete", "delete karne se pehle confirm popup", "sure hai na wala dialog", "confirmation box for destructive action",
      "dialog that blocks until i answer", "cancel or confirm modal"
    ],
    kw: ["are you sure", "confirm delete", "cannot close until i choose", "cancel confirm buttons", "destructive warning", "permanent delete warning", "yes no popup", "confirmation dialog"]
  },
  lightbox: {
    aka: [
      "click image to see it full screen", "photo opens large with dark background", "image gallery viewer with next arrow", "fullscreen photo preview",
      "photo pe click karke bada dikhao", "image ko zoom karke dekhne wala box", "gallery overlay with left and right arrows", "enlarge picture in a popup",
      "image viewer with close button", "thumbnails that open big preview"
    ],
    kw: ["fullscreen image", "click photo to enlarge", "dark backdrop gallery", "next previous image", "zoom photo", "image viewer overlay", "escape closes image", "gallery slideshow arrows"]
  },
  tour: {
    aka: [
      "step by step guide on first visit", "walkthrough that highlights parts of the page", "onboarding tour with next button", "coach marks pointing at buttons",
      "tutorial overlay that shows around elements", "first time guide jo screen pe steps dikhaye", "guided tour of the app", "spotlight overlay showing where to click",
      "onboarding bubbles step 1 of 4", "walk me through the interface"
    ],
    kw: ["first time", "step 1 of", "next skip buttons", "spotlight on element", "highlights where to click", "onboarding walkthrough", "coach mark bubble", "guided tutorial overlay"]
  },
  "hover-card": {
    aka: [
      "profile preview when i hover a name", "user card that appears on hover", "peek card on hover", "mini profile popup on hover",
      "name pe hover karne pe profile card", "hover se user ka preview", "card with avatar and name on hover", "hover preview for links",
      "popup showing user details on hover", "hover ka card with bio and follow button"
    ],
    kw: ["hover a username", "preview card on hover", "profile peek", "shows avatar and bio", "hover preview popup", "mini profile card", "appears after short delay", "hover user mention"]
  },
  navbar: {
    aka: [
      "bar at the top with logo and links", "top navigation with menu items", "header with logo on left and links on right", "sticky top bar with navigation",
      "website ke top pe menu bar", "upar wala navigation bar", "top bar with logo and login button", "app header with nav links",
      "menu bar across the top", "responsive header with hamburger on mobile"
    ],
    kw: ["logo and links", "at the top of the page", "sticky top", "hamburger on mobile", "header navigation", "top bar with menu", "links on the right", "brand on the left"]
  },
  sidebar: {
    aka: [
      "vertical menu on the left side", "side navigation that can collapse", "left menu with icons and labels", "navigation sidebar that hides on small screens",
      "left side ka menu", "side me menu jo chhota bada ho sake", "vertical nav with sections", "panel on the left with links",
      "collapsible side menu", "app sidebar with icons"
    ],
    kw: ["on the left", "collapses to icons", "vertical navigation", "side menu links", "hamburger toggles it", "left panel menu", "sections in sidebar", "active item highlighted"]
  },
  tabs: {
    aka: [
      "tabs at the top to switch views", "tab bar with panels under it", "click a tab to show different content", "section switcher with underline on active tab",
      "upar tabs jo content badalte hain", "tab buttons ke neeche alag content", "horizontal tabs with three sections", "tabs with icons and labels",
      "switch between tab panels", "tab strip where one tab is active"
    ],
    kw: ["tabs on top", "switch panels", "active tab underline", "arrow keys switch tabs", "tab list with three tabs", "click tab changes content", "tabpanel", "one tab at a time"]
  },
  breadcrumbs: {
    aka: [
      "path of links at the top showing where i am", "home slash section slash page trail", "breadcrumb navigation with chevrons", "trail of parent pages",
      "upar path jo dikhaye main kahan hoon", "home se current page tak ka rasta", "navigation trail like home products shoes", "clickable path back to parent pages",
      "breadcrumb links separated by slashes", "you are here path navigation"
    ],
    kw: ["where i am", "path of links", "home chevron section", "parent pages trail", "back to parent", "current page last", "separator arrows", "hierarchy path"]
  },
  pagination: {
    aka: [
      "page numbers at the bottom of the list", "next and previous buttons for pages", "pager with page 1 2 3", "paginate results with page size",
      "list ke neeche page number", "agle pichle page ke buttons", "pagination with arrows and page numbers", "show 10 per page with page links",
      "page switcher for search results", "numbered pages at bottom"
    ],
    kw: ["next previous", "page numbers", "page 1 2 3", "go to page", "per page selector", "first last arrows", "disabled arrow at ends", "total pages count"]
  },
  stepper: {
    aka: [
      "multi step form with progress at top", "wizard with step 1 step 2 step 3", "checkout steps showing current step", "numbered steps with next and back",
      "form jo steps me ho", "step by step form with back next", "progress steps with checkmarks", "onboarding form with stages",
      "multi stage flow with step indicator", "step indicator with completed steps ticked"
    ],
    kw: ["step 1 of 3", "next back buttons", "completed steps check", "current step highlighted", "form in stages", "wizard steps", "multi step checkout", "click previous steps"]
  },
  "segmented-control": {
    aka: [
      "two or three options side by side like ios", "pill switcher with one selected", "segmented buttons for day week month", "toggle between options in a row",
      "ios style segmented control", "do options ke beech switch", "pill buttons where one is highlighted", "row of buttons to pick a view",
      "filter pills that switch content", "tabs styled as pills"
    ],
    kw: ["like ios", "one option selected", "pill switcher", "two options side by side", "day week month toggle", "sliding indicator", "radio style buttons", "segmented buttons"]
  },
  menubar: {
    aka: [
      "desktop app menu with file edit view", "menu bar across the top like notepad", "application menu with submenus", "file edit view help menu",
      "desktop style menu bar", "upar file edit view wala menu", "menu bar where clicking opens a dropdown", "classic computer menu bar with keyboards",
      "menu bar with nested submenus", "window menu like file edit help"
    ],
    kw: ["file edit view", "desktop menu bar", "submenus open sideways", "alt arrow keys", "menu titles across top", "app menu", "help menu", "keyboard navigable menubar"]
  },
  "bottom-nav": {
    aka: [
      "tab bar at the bottom of the phone", "mobile navigation icons at bottom", "bottom bar with home search profile", "app tabs fixed at the bottom on mobile",
      "phone ke neeche wala menu", "bottom me icons wala navigation", "mobile bottom tab bar with 4 items", "bottom navigation that stays fixed",
      "bar at bottom of phone screen with icons", "app bottom tabs with labels"
    ],
    kw: ["bottom of phone", "fixed at bottom", "icons with labels", "home search profile tabs", "mobile tab bar", "safe area padding", "active tab highlighted", "4 destinations"]
  },
  toc: {
    aka: [
      "list of section links for this page", "jump to heading links on the side", "table of contents with anchor links", "outline of the article on the right",
      "page ke headings ka list", "article ke sections pe jump karne wale links", "in this page navigation with sections", "side links that jump to headings",
      "article outline that highlights current section", "clickable headings list"
    ],
    kw: ["jump to heading", "on this page", "anchor links", "outline of sections", "highlights current heading", "side table of contents", "article sections", "smooth scroll to heading"]
  },
  "text-input": {
    aka: [
      "single line box to type text", "input field with label and placeholder", "text box for typing a name", "form field that takes one line",
      "naam likhne wala box", "text enter karne ka field", "labeled text input with helper text", "input with clear button",
      "email input field with placeholder", "basic text box for forms"
    ],
    kw: ["type text", "single line", "with label", "placeholder text", "required field", "character counter", "clear button", "helper text below"]
  },
  textarea: {
    aka: [
      "big box where i can type many lines", "multiline text area for comments", "description box that grows as i type", "box for writing long message",
      "bada text box jisme kayi lines likh saku", "comment likhne wala bada box", "textarea with character count", "multi line input with resize handle",
      "message box that auto expands", "long text field with counter"
    ],
    kw: ["multiple lines", "auto grow", "resize handle", "long message", "character count", "comment box", "description field", "max length"]
  },
  select: {
    aka: [
      "dropdown to pick one option", "select box with choices", "choose one from a list field", "dropdown field with country options",
      "list me se ek option chuno", "dropdown jisme ek choose karna ho", "native select with placeholder", "form dropdown with options",
      "select menu for picking a value", "option picker that opens a list"
    ],
    kw: ["pick one option", "choose from list", "dropdown field", "select placeholder", "options list", "keyboard typeahead", "selected value shown", "form select"]
  },
  combobox: {
    aka: [
      "type to search and pick from suggestions", "search box with dropdown suggestions", "autocomplete input that filters as i type", "type ahead select with matching options",
      "type karte hi suggestions aane wala box", "search wala dropdown jo filter kare", "input with suggestion list below", "searchable dropdown to pick a city",
      "type and see matching options", "combobox with filter and keyboard choice"
    ],
    kw: ["as i type", "suggestions appear", "filter options", "autocomplete", "typeahead", "search and pick", "highlight matching option", "enter picks suggestion"]
  },
  multiselect: {
    aka: [
      "pick multiple options from a dropdown", "select many tags from list", "multi select dropdown with chips", "choose more than one option",
      "ek se zyada option chunne wala dropdown", "multi select with removable chips", "dropdown where i can select several items", "tag selector for multiple values",
      "select multiple with checkboxes inside", "multi picker that shows count"
    ],
    kw: ["select multiple", "chips inside input", "remove tag with x", "checkboxes in dropdown", "several options", "multi dropdown", "selected count", "max selections"]
  },
  checkbox: {
    aka: [
      "tick box to agree to terms", "checkbox with label next to it", "check all items in a list", "square tick boxes with indeterminate state",
      "tick karne wala box", "check box with label", "tick multiple options", "checkbox group with select all",
      "box that ticks with checkmark", "terms and conditions tick box"
    ],
    kw: ["tick box", "check all", "tick multiple", "indeterminate", "agree to terms", "square box with label", "checked unchecked", "checkbox group"]
  },
  radio: {
    aka: [
      "circle buttons where only one can be picked", "pick one choice from radio options", "radio group with two options", "single select circles with labels",
      "gol buttons jisme ek hi choose ho", "radio buttons for single choice", "choose one of three options with round buttons", "radio group inside a fieldset",
      "round option buttons only one active", "single choice buttons"
    ],
    kw: ["pick one", "single choice", "round buttons", "only one selected", "radio group", "arrow keys change choice", "mutually exclusive", "circles to choose"]
  },
  switch: {
    aka: [
      "on off toggle switch", "ios style switch to enable setting", "toggle button that slides on and off", "theme like flip switch",
      "on off karne wala switch", "chalu band karne ka toggle", "switch with label on left", "small sliding on off button",
      "toggle setting for notifications", "ios switch green when on"
    ],
    kw: ["turn on off", "enable disable", "on off slider", "ios switch", "toggle setting", "slides to switch", "immediate effect", "label beside switch"]
  },
  slider: {
    aka: [
      "drag a handle to pick a number", "range slider for min and max price", "volume slider with thumb", "drag thumb between 0 and 100",
      "slider ghuma kar value chuno", "range slider jisme drag karke number set ho", "price range slider with two handles", "slider for brightness or volume",
      "horizontal slider with min max labels", "drag knob to set value"
    ],
    kw: ["drag to set value", "min max range", "volume slider", "two handles", "thumb with tooltip", "step increments", "0 to 100", "keyboard arrows adjust"]
  },
  "date-picker": {
    aka: [
      "popup calendar to pick a date", "click a field to choose date from calendar", "date picker with month and year", "date input with calendar dropdown",
      "calendar khol kar date chunne wala field", "tap pe calendar dikhne wala date box", "input with calendar icon to pick a day", "pick a day from month grid",
      "datepicker popup with today button", "choose birth date from calendar"
    ],
    kw: ["pick a date", "calendar popup", "choose a day", "month year navigation", "date input", "today button", "disable past dates", "type date manually"]
  },
  "date-range": {
    aka: [
      "pick start date and end date", "two calendars side by side for check in and check out", "date range picker for booking", "from date to date selector",
      "start aur end date chunne wala calendar", "check in checkout dates picker", "calendar with range highlight", "pick between two dates",
      "hotel booking date range", "two month calendar with range selected"
    ],
    kw: ["start and end date", "two calendars", "check in check out", "highlight range", "for booking", "from date to date", "presets like last 7 days", "nights count"]
  },
  "file-drop": {
    aka: [
      "drag and drop file here to upload", "upload box with drag drop area", "click to choose a file or drop it", "image upload dropzone with preview",
      "file drag karke upload karne wala box", "photo upload karne ka area", "drop zone with dashed border", "upload files with progress bar",
      "choose file button with preview", "pdf upload drop area"
    ],
    kw: ["drag file here", "upload image", "choose file", "dropzone", "dashed border", "file preview", "max size error", "upload progress"]
  },
  otp: {
    aka: [
      "six boxes for verification code", "6 digit otp input boxes", "enter the code from sms", "one time password boxes with auto move",
      "sms wala 6 digit code dale", "otp ke 6 boxes", "verification code input with paste support", "code boxes that move next on type",
      "enter otp with resend timer", "pin code boxes for phone verification"
    ],
    kw: ["6 digit code", "boxes for code", "verification code", "one time password", "auto advance", "paste code", "resend code timer", "sms code"]
  },
  "tag-input": {
    aka: [
      "type and press enter to add tags", "chips input for emails", "tag input with removable chips", "add multiple tags with x on each",
      "type karke enter se tag add karo", "chips wala input jisme tags lagte hain", "email tag input with suggestions", "keywords input as chips",
      "enter adds tag backspace removes", "label input with removable tokens"
    ],
    kw: ["press enter to add", "chips", "remove with x", "emails as chips", "tags input", "backspace removes", "suggestions while typing", "max tags"]
  },
  search: {
    aka: [
      "search box with magnifier icon", "search bar to find things", "input with search icon and clear button", "search field that filters results",
      "search karne wala box", "find karne ka search box", "search input with placeholder and shortcut hint", "big search bar with icon",
      "search box with clear x", "filter results as i type in search box"
    ],
    kw: ["magnifier icon", "search box", "clear button", "find something", "filters results", "keyboard shortcut", "search placeholder", "submit on enter"]
  },
  rating: {
    aka: [
      "five stars to rate", "star rating with hover highlight", "click stars to give rating", "thumbs up down rating buttons",
      "5 star dene wala rating", "stars pe click karke rate karo", "star rating with readonly mode", "review stars with half star support",
      "rate this out of five stars", "stars with number label"
    ],
    kw: ["5 stars", "click to rate", "hover preview", "thumbs up down", "rate this", "half star", "readonly stars", "selected rating value"]
  },
  "data-table": {
    aka: [
      "table with rows and columns", "sortable table with search and filters", "spreadsheet like data grid", "table that i can sort by column",
      "rows columns wali table", "table jisme sort aur filter ho", "data table with pagination and sort arrows", "grid of data with sticky header",
      "table with checkbox column and sorting", "filterable table with search box"
    ],
    kw: ["rows and columns", "sortable columns", "filter table", "pagination", "column headers", "ascending descending", "select rows checkbox", "sticky header"]
  },
  "virtual-list": {
    aka: [
      "list with thousands of rows that stays smooth", "only render visible rows", "windowing for huge lists", "long list that performs without lag",
      "hazaron rows wali smooth list", "badi list jo lag na kare", "virtualized list with fixed row height", "performance list rendering visible items only",
      "huge scrolling list without slowing down", "long list with overscan rows"
    ],
    kw: ["thousands of rows", "smooth scrolling", "only visible items", "huge list lags", "fixed row height", "windowed list", "overscan buffer", "variable heights"]
  },
  "infinite-scroll": {
    aka: [
      "load more items when i scroll down", "feed that keeps loading as i scroll", "auto load next page on scroll", "endless list that fetches more",
      "scroll karne pe aur items load ho", "neeche scroll karte jao aur list badhti jaye", "infinite feed with loading spinner at bottom", "load next page automatically near bottom",
      "scroll down to see more posts", "endless scrolling list with sentinel"
    ],
    kw: ["load more on scroll", "bottom spinner", "auto load next page", "endless feed", "sentinel at bottom", "stop at last page", "error retry at bottom", "loads 20 at a time"]
  },
  accordion: {
    aka: [
      "faq list that expands on click", "collapsible sections hide and show content", "click a row to open its details", "expandable list where one opens at a time",
      "click karke khulne wale sections", "faq jisme question pe click karke answer dikhe", "accordion with plus minus icons", "collapsible panels with chevrons",
      "show hide content sections", "expandable rows one at a time"
    ],
    kw: ["click to expand", "hide show content", "faq list", "one at a time", "plus minus icon", "chevron rotates", "collapsible sections", "expanded state"]
  },
  card: {
    aka: [
      "product card with image title and price", "box with image text and button", "info card with title description and link", "clickable card that opens details",
      "photo aur text wala card", "product dikhane wala box", "card with thumbnail and title", "article preview card with image",
      "content card with hover effect", "small tile with image heading and action"
    ],
    kw: ["image on top", "title and description", "price and button", "clickable card", "hover lift", "thumbnail", "content card", "info tile"]
  },
  carousel: {
    aka: [
      "slideshow of images with next and previous arrows", "swipe through slides with dots", "image slider that auto plays", "carousel with dots under it",
      "images ko slide karke dekhne wala box", "arrow se next image dikhane wala slider", "banner carousel with pagination dots", "loop images sideways",
      "swiper for featured products", "slide deck of cards with arrows"
    ],
    kw: ["swipe images", "next prev arrows", "slideshow", "dots to switch", "auto play", "loop slides", "pause on hover", "one slide at a time"]
  },
  timeline: {
    aka: [
      "vertical list of events in order", "activity history with dots on a line", "order tracking timeline", "event log with dates on a vertical line",
      "time ke saath events wali line", "activity feed jo upar se neeche ho", "timeline of what happened when", "history list with dates and dots",
      "vertical steps with connecting line", "chronological activity timeline"
    ],
    kw: ["list of events in order", "vertical line with dots", "activity history", "dates and times", "latest first", "status per event", "timeline connector", "order tracking"]
  },
  tree: {
    aka: [
      "file tree with folders inside folders", "nested expandable list like folders", "hierarchy tree with expand arrows", "folder tree sidebar for files",
      "folders ke andar folders wali list", "expand collapse wala tree", "nested items with indentation", "tree view with chevrons to expand",
      "directory tree of files", "hierarchical list with plus minus"
    ],
    kw: ["folders inside folders", "expand collapse", "nested indentation", "tree with chevrons", "file explorer tree", "parent child nodes", "select node", "keyboard arrows expand"]
  },
  stat: {
    aka: [
      "big number card for dashboard", "kpi card with number and trend arrow", "metric tile showing percentage up", "stat card with label and change",
      "dashboard me bada number dikhane wala card", "count aur arrow wala metric card", "sales total card with green up arrow", "number tile with small sparkline",
      "summary card with count and comparison", "stat box with label value and trend"
    ],
    kw: ["big number", "dashboard metric", "percentage up down", "label and value", "trend arrow", "compared to last month", "kpi tile", "small sparkline"]
  },
  badge: {
    aka: [
      "small pill label showing new", "little count bubble on an icon", "status chip with colored dot", "tiny tag next to a title",
      "chhota label jo status dikhaye", "count dikhane wala chhota bubble", "badge with number on bell icon", "small status pill like active or pending",
      "tag with unread count", "tiny rounded label"
    ],
    kw: ["small label", "count bubble", "unread count", "status pill", "little tag", "colored dot", "dot notification", "rounded badge"]
  },
  avatar: {
    aka: [
      "profile picture in a circle", "user image with fallback initials", "avatar with initials when no photo", "stacked group of user photos",
      "gol profile photo", "photo na ho to initials dikhane wala avatar", "user avatar with online status dot", "profile pic circle with letter",
      "avatar group with plus count", "round user image with fallback"
    ],
    kw: ["profile picture", "fallback initials", "circle photo", "online status dot", "group of faces", "user image", "initials avatar", "broken image fallback"]
  },
  skeleton: {
    aka: [
      "grey placeholder boxes while loading", "shimmer placeholder for content", "fake grey lines before data loads", "loading skeleton cards",
      "loading ke time grey boxes", "content aane se pehle placeholder", "shimmer animation placeholder", "skeleton screen matching the layout",
      "grey circles and bars loading state", "placeholder blocks with pulse"
    ],
    kw: ["grey boxes while loading", "placeholder shapes", "shimmer", "loading placeholder", "pulse animation", "fake content", "matches final layout", "no spinner"]
  },
  "empty-state": {
    aka: [
      "message when there are no items yet", "nothing here illustration with button", "no results found state", "blank page with create button",
      "jab kuch na ho to message dikhaye", "empty list pe illustration aur button", "no data yet with call to action", "zero results screen",
      "nothing to show here placeholder", "empty inbox with add first item button"
    ],
    kw: ["nothing here", "no results", "no items yet", "illustration and button", "empty page", "call to action", "clear filters button", "friendly message"]
  },
  progress: {
    aka: [
      "bar that fills as something loads", "progress bar showing percent", "upload progress bar with percentage", "loading bar that shows how far along",
      "kitna load hua wo dikhane wali bar", "upload ka progress dikhane wala bar", "progress indicator with percent label", "bar filling from left to right",
      "completion bar with steps", "thin progress line at top"
    ],
    kw: ["shows progress", "bar filling", "percentage complete", "upload progress", "how far along", "indeterminate bar", "progress value", "steps done"]
  },
  chart: {
    aka: [
      "line chart of sales over time", "bar chart with months on bottom", "graph showing numbers going up", "dashboard chart with tooltips",
      "sales ka graph dikhane wala chart", "numbers ka chart jo trend dikhaye", "bar and line graph for analytics", "chart with axis labels and legend",
      "revenue chart by month", "data visualization with hover tooltip"
    ],
    kw: ["chart of sales", "over time", "bars and lines", "dashboard chart", "axis labels", "legend", "tooltip on hover", "trend line"]
  },
  spinner: {
    aka: [
      "spinning circle while loading", "loading icon that rotates", "small spinner in a button", "activity indicator spinning",
      "ghoomne wala loading circle", "loading hone par ghoomne wala icon", "spinner with loading text", "circular loader with dots",
      "please wait spinner", "animated loading ring"
    ],
    kw: ["spinning circle", "loading", "please wait", "activity indicator", "rotating ring", "small spinner", "inside button", "aria busy"]
  },
  alert: {
    aka: [
      "warning box with colored border", "inline error message under field", "info banner message with icon", "colored alert box with title and text",
      "warning dikhane wala colored box", "error message jo form ke upar aaye", "inline notice with icon and close button", "success message box",
      "dismissible alert box", "red error box at the top"
    ],
    kw: ["warning message", "colored box", "error at top of form", "info banner", "notice box", "icon and text", "success error warning info", "inline alert"]
  },
  "error-boundary": {
    aka: [
      "fallback screen when the app crashes", "something went wrong screen with retry", "catch errors and show friendly message", "error fallback instead of blank page",
      "app crash ho jaye to friendly message", "kuch galat ho gaya wala screen", "boundary that catches component errors", "reload button on error screen",
      "something went wrong with details", "error fallback ui"
    ],
    kw: ["app crashes", "show fallback", "catch errors", "something went wrong", "reload screen", "reset button", "error details", "blank screen prevention"]
  },
  "loading-overlay": {
    aka: [
      "full screen overlay that blocks clicks while loading", "page goes dark with spinner in middle", "busy overlay while saving", "blocking loader over the whole page",
      "loading ke time poori screen block ho jaye", "save hone tak page pe overlay", "full page loading spinner with dark background", "overlay that prevents clicking while busy",
      "saving overlay on top of everything", "whole page busy indicator"
    ],
    kw: ["blocks page while loading", "full page spinner", "full screen overlay", "while saving", "cannot click while loading", "dark overlay", "busy overlay", "aria busy"]
  },
  "split-pane": {
    aka: [
      "two panels with a draggable divider between them", "resize panels by dragging middle line", "split view like an editor with sidebar", "left and right panes i can resize",
      "do panels ke beech ki line drag karke resize karo", "draggable divider between two panels", "split screen panels with handle", "editor style resizable panes",
      "drag middle line to resize", "two columns with resizable splitter"
    ],
    kw: ["drag divider", "drag to resize", "two panels", "resize panels", "draggable middle line", "min max width", "double click resets", "keyboard arrow resize"]
  },
  masonry: {
    aka: [
      "pinterest style grid with uneven heights", "columns of cards with different heights", "staggered image grid", "brick layout cards fill gaps",
      "alag alag height ke cards ka grid", "pinterest jaisa grid", "masonry grid with no gaps", "uneven columns of photos",
      "staggered vertical card layout", "waterfall layout of images"
    ],
    kw: ["uneven grid", "pinterest", "different heights", "staggered columns", "brick layout", "fills gaps", "masonry columns", "images of different sizes"]
  },
  "sticky-header": {
    aka: [
      "header that stays on top while scrolling", "sticky bar at top that follows scroll", "fixed top header that shrinks on scroll", "navigation that sticks after scrolling",
      "scroll karne pe upar chipka rahe", "header jo scroll ke saath upar hi rahe", "sticky navbar with shadow on scroll", "fixed top bar stays visible",
      "header that hides when scrolling down and shows up when scrolling up", "pinned header at top"
    ],
    kw: ["stays at top when scroll", "sticky nav", "follows scroll", "fixed top bar", "adds shadow on scroll", "shrinks on scroll", "hide on scroll down", "pinned header"]
  },
  "dashboard-shell": {
    aka: [
      "admin dashboard layout with sidebar and content", "app shell with top header and side menu", "dashboard frame with sidebar header and main area", "admin panel layout",
      "sidebar aur content wala dashboard", "admin panel ka layout", "app frame with sidebar and topbar", "dashboard layout with nav on side",
      "admin layout with header sidebar and main content", "back office shell layout"
    ],
    kw: ["sidebar plus content", "admin dashboard", "header and sidebar", "app frame", "main content area", "dashboard layout", "responsive sidebar", "breadcrumbs and content"]
  },
  "responsive-grid": {
    aka: [
      "grid of cards that wraps to next row", "responsive card grid with auto columns", "cards arranged in columns that adjust to screen", "auto fit grid of tiles",
      "cards ka grid jo screen ke hisaab se adjust ho", "responsive columns wala grid", "grid that shows 3 columns on desktop and 1 on mobile", "auto fill grid of cards",
      "evenly spaced card grid", "flexible grid layout for cards"
    ],
    kw: ["grid of cards", "responsive columns", "auto fit", "cards wrap", "columns adjust to screen", "minmax columns", "gap between cards", "1 column on mobile"]
  },
  "scroll-area": {
    aka: [
      "scrollable box with custom scrollbar", "area inside a panel that scrolls smoothly", "styled scrollbar container", "scrollable region with fade edges",
      "custom scrollbar wala box", "panel ke andar scroll hone wala area", "smooth scrolling container with thin scrollbar", "scroll area with always visible scrollbar",
      "overflow box that scrolls", "scrollable list with styled scrollbar"
    ],
    kw: ["custom scrollbar", "smooth scroll area", "scrollable box", "styled scrollbar", "scroll inside panel", "overflow auto", "scrollbar gutter", "fade edges"]
  },
  "aspect-frame": {
    aka: [
      "box that keeps 16:9 ratio", "video frame that maintains aspect ratio", "image container that does not stretch", "responsive box with fixed aspect ratio",
      "16:9 ratio me image dikhane wala box", "image ko stretch kiye bina frame me fit karo", "square frame for avatar image", "ratio box that scales with width",
      "media frame with object fit cover", "aspect ratio container for video"
    ],
    kw: ["keep 16:9", "responsive image box", "video frame", "fixed ratio", "image not stretch", "object fit cover", "letterbox", "scales with width"]
  },
  cropper: {
    aka: [
      "crop image before uploading", "drag box over photo to crop", "zoom and crop profile picture", "image cropper with rotate and zoom",
      "photo upload se pehle crop karo", "image ko crop karne wala tool", "crop box with handles over the image", "square crop for profile photo",
      "crop and zoom photo then save", "drag corners to crop picture"
    ],
    kw: ["crop image", "crop photo", "zoom and pan", "crop box handles", "aspect ratio lock", "rotate image", "preview crop", "crop before upload"]
  },
  wysiwyg: {
    aka: [
      "rich text editor with bold and italic buttons", "editor like word with toolbar", "format text with headings and lists", "wysiwyg editor with toolbar and content area",
      "bold italic karne wala text editor", "word jaisa editor jisme format ho", "text editor with formatting toolbar", "write formatted text with links and bullets",
      "rich text box with toolbar buttons", "editor with bold italic underline list"
    ],
    kw: ["bold italic buttons", "formatting toolbar", "editor like word", "rich text box", "headings and lists", "insert link", "toolbar sticky", "html output"]
  },
  "code-editor": {
    aka: [
      "editor for writing code with line numbers", "code box with syntax colors", "playground editor with highlighted code", "code editor with tabs and line numbers",
      "code likhne wala editor", "syntax highlight wala code box", "monaco style editor in a box", "editor showing code with colored keywords",
      "write code with autocomplete brackets", "code playground with line numbers"
    ],
    kw: ["write code", "line numbers", "syntax highlighting", "code playground", "edit code", "colored keywords", "auto indent", "tab key spaces"]
  },
  "diff-viewer": {
    aka: [
      "show changes side by side", "red and green lines showing what changed", "compare two versions of a file", "code diff with added and removed lines",
      "kya badla wo red green me dikhao", "two versions ka comparison", "git diff style view", "side by side code changes",
      "added lines green removed lines red", "difference viewer for text versions"
    ],
    kw: ["show changes", "red green lines", "compare versions", "what changed", "git diff view", "side by side", "added removed", "line numbers"]
  },
  markdown: {
    aka: [
      "render markdown into formatted html", "markdown preview with headings and lists", "display readme formatted", "show markdown text nicely",
      "markdown ko formatted dikhane wala box", "readme jaisa formatted text", "preview markdown with code blocks", "md to html renderer",
      "render markdown with tables and bold", "formatted view of markdown content"
    ],
    kw: ["render markdown", "preview md", "formatted text", "md to html", "readme view", "safe html output", "code fences", "tables and lists"]
  },
  "video-player": {
    aka: [
      "video player with play pause and timeline", "watch video with controls at bottom", "video box with fullscreen and volume", "html5 video with custom controls",
      "video chalane wala player", "video play pause karne ke buttons", "movie player with progress bar and volume", "video with captions and fullscreen button",
      "play button in middle of video", "video scrubber with time display"
    ],
    kw: ["play pause button", "video timeline", "fullscreen video", "volume control", "video progress bar", "watch video", "captions", "skip 10 seconds"]
  },
  "color-picker": {
    aka: [
      "pick a color from a palette", "color picker with hex code input", "choose color from swatches and wheel", "color selector with opacity slider",
      "color chunne wala box", "hex code se color choose karo", "colour swatches with eyedropper", "rgb and hsl color inputs",
      "color wheel popup with recent colors", "palette picker for theme color"
    ],
    kw: ["pick a color", "hex code", "color swatch", "choose color", "rgb value", "color wheel", "eyedropper", "opacity slider"]
  },
  "number-input": {
    aka: [
      "number field with plus and minus buttons", "quantity stepper for cart", "input that only accepts numbers", "increment decrement buttons beside number",
      "plus minus wala number box", "quantity badhane ghatane wala box", "number input with min and max", "spinner arrows for quantity",
      "count box with plus minus", "quantity selector in cart"
    ],
    kw: ["plus minus buttons", "quantity", "how many", "increment decrement", "number with arrows", "min max", "step by 1", "cart count"]
  },
  "time-picker": {
    aka: [
      "pick a time from dropdown", "time selector with hours and minutes", "choose appointment time with am pm", "time input with clock icon",
      "time chunne wala dropdown", "kitne baje hai wo select karo", "hour minute picker", "time field with am pm toggle",
      "select meeting time from list", "clock time picker input"
    ],
    kw: ["pick a time", "hour and minute", "choose time", "am pm", "set appointment time", "select hour", "time dropdown", "24 hour format"]
  },
  footer: {
    aka: [
      "footer with links at the bottom of the page", "site footer with copyright and social icons", "bottom section with columns of links", "page footer with newsletter signup",
      "page ke sabse neeche links wala part", "website footer with copyright", "footer columns with about and contact", "bottom of page links and social icons",
      "site map links at bottom", "footer bar with logo and legal links"
    ],
    kw: ["bottom of page", "links at bottom", "copyright line", "social icons", "site map footer", "columns of links", "legal links", "newsletter signup"]
  },
  hero: {
    aka: [
      "big headline section at the top of landing page", "hero with big title and call to action button", "first section of homepage with image", "banner at top with headline and cta",
      "landing page ka sabse upar wala bada section", "homepage pe bada heading aur button", "hero section with image on right and text on left", "above the fold headline with buttons",
      "landing hero with headline subtext and cta", "big intro section with button"
    ],
    kw: ["big headline at top", "landing page top", "call to action button", "first section of homepage", "hero with image", "subheadline", "above the fold", "two buttons"]
  },
  "pricing-table": {
    aka: [
      "three pricing plan cards side by side", "monthly yearly toggle with price cards", "compare plans with features list", "subscription pricing tiers with popular badge",
      "teen plan wale pricing cards", "monthly yearly price toggle", "plan comparison table with checkmarks", "pricing cards basic pro enterprise",
      "choose a plan with feature list", "price tiers with most popular highlighted"
    ],
    kw: ["three plans", "monthly yearly toggle", "price cards", "choose a plan", "most popular plan", "pricing tiers", "feature checkmarks", "per month price"]
  },
  "profile-header": {
    aka: [
      "profile top with cover image and avatar", "user profile header with name and follow button", "profile page header with cover photo and bio", "cover banner with avatar overlapping",
      "profile ke upar cover photo aur dp", "user profile ka header with bio and follow", "profile top section with name username and stats", "cover image with round avatar on top",
      "twitter style profile header", "profile banner with edit button"
    ],
    kw: ["cover image and avatar", "name and bio", "follow button", "profile picture at top", "cover photo", "username and stats", "edit profile", "overlapping avatar"]
  },
  "notification-center": {
    aka: [
      "bell icon that opens list of notifications", "notification dropdown with unread items", "inbox panel of alerts", "bell button with red dot and notifications list",
      "bell icon pe notifications ki list", "unread notifications wala panel", "alerts dropdown with mark all read", "notification bell with badge count",
      "list of recent alerts and activity", "notification tray with read and unread"
    ],
    kw: ["bell icon", "list of notifications", "unread dot", "mark all read", "alerts dropdown", "what did i miss", "notification count", "clear all"]
  },
  "cookie-banner": {
    aka: [
      "cookie consent banner at the bottom", "accept or reject cookies popup", "we use cookies notice with buttons", "gdpr consent banner",
      "cookies accept karne wala banner", "cookie notice neeche se aane wala", "cookie popup with accept all and settings", "privacy consent bar at bottom",
      "accept cookies button on a banner", "cookie preferences banner"
    ],
    kw: ["accept cookies", "cookie at the bottom", "privacy consent", "reject cookies", "gdpr popup", "we use cookies", "cookie settings", "accept all button"]
  },
  "drag-sort": {
    aka: [
      "drag items to reorder the list", "sortable list with drag handles", "move items up and down by dragging", "reorder rows with drag and drop",
      "items ko drag karke order badlo", "list ko drag se rearrange karo", "sortable todo list with handle", "drag item to new position in list",
      "reorder list with grab handle", "drag to change order"
    ],
    kw: ["drag to reorder", "move items up down", "sortable", "change order by dragging", "grab handle", "drop indicator", "keyboard move", "saves new order"]
  },
  kanban: {
    aka: [
      "board with columns of cards like trello", "drag cards between todo doing and done columns", "task board with columns", "kanban board with draggable cards",
      "trello jaisa board jisme cards drag ho", "columns wala task board", "drag task from one column to another", "columns todo in progress done",
      "cards move between columns on drag", "project board with swim lanes"
    ],
    kw: ["columns of cards", "drag cards between columns", "drag between columns", "task board", "todo doing done", "trello", "kanban columns", "move card to another column"]
  },
  calendar: {
    aka: [
      "month view calendar with events on days", "schedule grid with events", "calendar showing events for the month", "month grid where days have events",
      "month ka calendar with events", "din pe events dikhane wala calendar", "full calendar with today highlighted", "event calendar month view",
      "calendar grid with prev next month arrows", "schedule board with date cells"
    ],
    kw: ["month grid", "events on days", "schedule", "calendar with events", "week view", "today highlighted", "prev next month", "click day to add event"]
  },
  chat: {
    aka: [
      "chat window with message bubbles", "conversation thread with input at bottom", "messages list with my bubbles on right", "chat ui with avatar and typing indicator",
      "chat wali window", "messages ke bubbles wala chat", "send message box with chat bubbles", "conversation with input and send button",
      "messenger style chat thread", "chat panel with scroll to latest"
    ],
    kw: ["message bubbles", "chat with input", "conversation", "send message", "chat window", "typing indicator", "timestamps", "scroll to newest"]
  },
  comments: {
    aka: [
      "comment section with replies", "nested comment thread", "list of comments with reply box", "comment box and thread of replies",
      "comments ki list aur reply", "comment section jisme reply ho", "discussion thread with nested replies", "reply to a comment indented below",
      "comment feed with like and reply buttons", "nested replies under a comment"
    ],
    kw: ["reply to comments", "nested replies", "discussion", "comment list", "thread of replies", "comment box", "like comment", "indented replies"]
  },
  "keyboard-shortcuts": {
    aka: [
      "popup showing all keyboard shortcuts", "press question mark to see hotkeys", "shortcut help sheet with key caps", "list of keyboard shortcuts grouped by section",
      "keyboard shortcuts dikhane wala popup", "hotkeys ki list", "shortcut cheat sheet modal", "modal with cmd k and other keys",
      "show keyboard keys with their actions", "hotkey help overlay"
    ],
    kw: ["press question mark", "keyboard shortcuts modal", "hotkey list", "key hints", "cmd shortcuts", "key caps", "grouped shortcuts", "close with escape"]
  },
  "theme-toggle": {
    aka: [
      "button to switch between light and dark mode", "sun moon icon toggle theme", "dark mode switch in header", "toggle light and dark colors",
      "light dark mode karne wala button", "sun moon wala theme toggle", "theme switch button with icon", "change between day and night mode",
      "dark mode on off button", "toggle page colors"
    ],
    kw: ["dark light mode", "theme switch", "sun moon", "change colors", "night mode", "saves preference", "follows system", "theme toggle button"]
  },
  "copy-button": {
    aka: [
      "button that copies text to clipboard", "click to copy code with tooltip", "copy button that says copied", "copy to clipboard icon button",
      "text copy karne wala button", "click pe code copy ho jaye", "copy icon with copied feedback", "button that copies a code block",
      "copy link button with checkmark", "one click copy button"
    ],
    kw: ["copy code", "click to copy", "copied tooltip", "copy text button", "clipboard", "copy icon", "shows copied for a second", "copy button"]
  },
  login: {
    aka: [
      "login page with email and password", "sign in form with remember me", "email password login form", "log in form with forgot password link",
      "email password se login karne wala form", "sign in karne wala page", "login form with show password toggle", "username password form with submit button",
      "sign in page with email and password fields", "login box with forgot password"
    ],
    kw: ["email password", "login page", "sign in", "log in form", "username password", "remember me", "forgot password", "show password"]
  },
  "password-strength": {
    aka: [
      "password strength meter with weak medium strong", "bar that shows how strong my password is", "password strength checklist with rules", "shows weak fair strong next to password field",
      "password kitna strong hai dikhane wala meter", "password strength ki bar", "green bar when password is strong", "password rules checklist under field",
      "strength indicator with requirements", "entropy meter for password"
    ],
    kw: ["shows password strength", "weak strong", "password meter", "how safe is password", "strength bar", "requirements checklist", "too weak message", "entropy"]
  },
  "social-auth": {
    aka: [
      "continue with google button", "sign in with github and google", "social login buttons", "oauth login with apple and google",
      "google se login karne wala button", "social login ke buttons", "login with google facebook github", "continue with email or google",
      "sign in with google button with logo", "social sign in options"
    ],
    kw: ["continue with google", "sign in with github", "oauth buttons", "social login", "login with apple", "third party login", "provider icons", "or divider"]
  }
};

/* Append React Bits vocabulary after the original phrase table so additions
   also survive when a pattern already has its own phrase batch above. */
var reactBitsPhrases = {
  carousel: {
    aka: ["circular carousel", "flex carousel", "infinite spiral", "depth carousel", "drift wall", "circular gallery", "dome gallery", "flying posters", "react bits carousel"],
    kw: ["cards arranged in a circle that i can spin", "a carousel that bends around in a circle", "horizontal cards that expand as i scroll", "images arranged in a spiral", "3d carousel with cards at different depths", "wall of images that drifts as i move", "gallery that wraps around a dome", "posters that fly across the screen"]
  },
  slider: { aka: ["morph slider", "elastic slider"], kw: ["slider with a stretchy elastic handle"] },
  "text-input": { aka: ["curved input"], kw: ["input field that bends around a curve"] },
  accordion: { aka: ["accordion gallery"], kw: ["gallery where one panel expands when i choose it"] },
  button: { aka: ["specular button"], kw: ["button with a shiny highlight that follows my pointer"] },
  select: { aka: ["option wheel"], kw: ["wheel that lets me spin through choices", "circular picker for choosing an option"] },
  sidebar: { aka: ["line sidebar"], kw: ["sidebar navigation with a moving line next to the active item"] },
  "virtual-list": { aka: ["animated list"], kw: ["list items that animate into place as i scroll"] },
  navbar: {
    aka: ["bubble menu", "card nav", "pill nav", "staggered menu", "gooey nav", "flowing menu", "infinite menu"],
    kw: ["menu buttons that float in bubbles", "navigation that opens into a row of cards", "navigation links inside a moving pill", "menu items that appear one after another", "navigation links connected by a gooey animation", "menu items that flow across the screen", "menu that loops through options forever"]
  },
  dock: { aka: ["dock"], kw: ["floating app icons that magnify when i hover"] },
  "responsive-grid": { aka: ["magic bento", "chroma grid"], kw: ["bento box grid with cards in different sizes", "colorful grid of profile cards"] },
  card: {
    aka: ["holo card", "reflective card", "tilted card", "fluid glass", "glass surface", "pixel card", "spotlight card", "border glow", "decay card", "card swap", "bounce cards", "scroll stack", "stack", "lanyard", "profile card", "glass icons"],
    kw: ["card with holographic foil that sparkles as it tilts", "card with a reflective surface that follows the light", "card that tilts when i move my mouse over it", "frosted glass card that bends the background", "glass panel with a soft reflective surface", "card with a pixelated hover effect", "card that lights up under a moving spotlight", "card with a glowing border", "cards that fade and scatter away", "cards that swap places when i click", "cards that bounce as they enter", "cards stacked on top of each other while i scroll", "playing card hanging from a lanyard and swinging", "profile card that tilts and shines", "glass icons on cards"]
  },
  tree: { aka: ["folder component"], kw: ["folder that opens and shows its contents"] },
  stat: { aka: ["counter component"], kw: ["number that counts up when it appears", "animated number counter"] },
  "model-viewer": { aka: ["3d model viewer", "product model viewer", "interactive 3d viewer", "floating 3d product"], kw: ["spin a product in 3d", "drag to rotate a 3d model", "3d object floating over a shadow", "interactive product preview", "zoom and rotate the model"] }
};
Object.keys(reactBitsPhrases).forEach(function (id) {
  var existing = window.PROMPTER_VOCAB.phrases[id] || {};
  var additions = reactBitsPhrases[id];
  existing.aka = (existing.aka || []).concat(additions.aka || []);
  existing.kw = (existing.kw || []).concat(additions.kw || []);
  window.PROMPTER_VOCAB.phrases[id] = existing;
});

