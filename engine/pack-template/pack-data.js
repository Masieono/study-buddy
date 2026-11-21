/* ==========================================================================
   PACK DATA SKELETON — copy this folder to packs/<your-pack-id>/, keep
   index.html as-is, and replace everything below with your subject's
   content. Full field-by-field spec: ../PACK_FORMAT.md
   ========================================================================== */

const PACK_META = {
  id:"your-pack-id",              // namespaces localStorage — must be unique across packs
  title:"📚 Your Exam Study Hub",  // <title> and header text (emoji optional, included verbatim)
  badge:"EXAM-CODE · vN",         // small badge shown next to the title
  refIntro:"The high-value, memorize-cold material for this pack."
};

/* Objective map: every obj string used below in QUESTIONS/FLASHCARDS/PBQS/
   DRILL_SETS must exist as a key here (used for chip tooltips, dashboard rows,
   and the flashcard/objective filter). */
const OBJECTIVES = {
  "1.1":"Example objective title",
  "1.2":"Another example objective"
};
// Domain number -> display name. Any number of domains is supported.
const DOMAINS = {1:"Example Domain One",2:"Example Domain Two"};
// Domain number -> exam weight (should sum to 1). Drives the weighted practice-test mix.
const DOMAIN_WEIGHT = {1:0.5,2:0.5};

/* Question bank. Fields:
   obj          objective string, must exist in OBJECTIVES
   q            question text
   c            array of choice strings
   a            index (0-based) of the correct choice, OR an array of indices for multi-select
   e            explanation shown after answering
   w (optional) {choiceIndex: "note shown next to that wrong choice"}
   difficulty (optional) "foundation" | "exam" | "challenge" — inferred from wording if omitted
   kind (optional) "recall" | "scenario" | "procedure" | "command" | "interpretation" — inferred if omitted */
const QUESTIONS = [
  {obj:"1.1",q:"Example question — what is the answer?",c:["Wrong","Right","Wrong","Wrong"],a:1,
   e:"Explain why the correct answer is correct and why the others are not."}
];

/* Flashcards: spaced repetition (SM-2), obj must exist in OBJECTIVES */
const FLASHCARDS = [
  {obj:"1.1",front:"Example prompt?",back:"Example answer."}
];

// Optional but expected by the engine; edit labels/keys to match your pack's own taxonomy if useful.
const DIFFICULTY_LABEL = {foundation:"Foundation",exam:"Exam-style",challenge:"Challenge"};
const KIND_LABEL = {recall:"Recall",scenario:"Scenario",procedure:"Procedure",command:"Command/tool",interpretation:"Interpretation"};

/* PBQ (performance-based question) drills. type "order": items must be listed
   in the correct order; the learner drags/reorders and is checked against it.
   type "match": pairs of [prompt, correct answer], shown as dropdowns. */
const PBQS = [
  {id:"example-order",obj:"1.1",type:"order",title:"Example ordering drill",
   prompt:"Put these steps in order.",
   items:["Step one","Step two","Step three"],
   explanation:"Why this order matters."},
  {id:"example-match",obj:"1.2",type:"match",title:"Example matching drill",
   prompt:"Match each term to its definition.",
   pairs:[["Term A","Definition A"],["Term B","Definition B"]],
   explanation:"What ties these together."}
];

/* Typed-recall drill sets (optional — omit or leave as an empty array if your
   subject has no command/tool-name recall component). One nav tab + section
   is generated per entry. items: {cmd, aka:[...], name, desc, obj, cat} —
   "cmd" is the exact accepted answer; "aka" are accepted aliases; multi-word
   "cmd" values are treated as GUI names (typed whole) unless the second word
   starts with "/" or "-", in which case the flagless first word is also
   accepted (e.g. "sfc /scannow" also accepts "sfc"). */
const DRILL_SETS = [
  {
    id:"tools",tabLabel:"🛠️ Tools",objTag:"1.1 · 1.2",
    title:"Example Tool Trainer",
    hint:"You're shown what a tool does — type its name or command.",
    items:[
      {cmd:"example-cmd",aka:[],name:"Example Tool",obj:"1.1",cat:"Example category",desc:"What this tool does"}
    ]
  }
];

/* Reference tab sections, rendered in order as <h3>title</h3>{html}.
   html is trusted, pack-authored markup — not escaped, so it can contain
   tables/lists/etc. Never put learner-supplied or untrusted text here. */
const REFERENCE_SECTIONS = [
  {title:"📌 Example reference topic",html:"<p>Rendered as-is. Use tables, lists, or bold text freely.</p>"}
];
