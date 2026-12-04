// SKETCH, not tested in the lab: the runtime half of spritelab2-prompt-blocks.ts.
// Goes in SpriteLab2Engine.js, in the same per-run closure as today's
//   let systemPrompt = '';
//   library.commands.setSystemPrompt = ...
// so every prompt layer and the memory reset when the student presses Run again.
// The playground (Prompt blocks playground.html) runs this same logic.
// No change to ai/text/askAi.ts is needed.

const MAX_PROMPT_CHARACTERS = 1000; // same as clipPrompt() in askAi.ts
const MAX_MEMORY_MESSAGES = 10; // open question: the right cap

// --- per run -------------------------------------------------------------
let systemPrompt = ''; // existing
const layers = {
  persona: '',
  context: new Map(), // label -> value; the same label replaces the old value
  format: '',
  constraints: [], // no duplicates
};
const memory = {
  max: 0, // 0 = memory off, as today
  messages: [], // {role: 'user' | 'assistant', content}
};

// --- prompt layers -----------------------------------------------------------
library.commands.setPersona = text => {
  if (canAskAi()) layers.persona = String(text ?? '');
};
library.commands.addContext = (label, value) => {
  if (canAskAi()) layers.context.set(String(label ?? ''), String(value ?? ''));
};
library.commands.setOutputFormat = text => {
  if (canAskAi()) layers.format = String(text ?? '');
};
library.commands.addConstraint = text => {
  const rule = String(text ?? '');
  if (canAskAi() && rule && !layers.constraints.includes(rule)) {
    layers.constraints.push(rule);
  }
};

/** The student's half of the system prompt: `set system prompt` first, then
    one labeled line per layer. buildSystemPrompt() still puts the lab's
    hidden rules above it, and clipPrompt() still cuts it at 1000 characters. */
function composeStudentSystemPrompt() {
  const lines = [];
  if (systemPrompt) lines.push(systemPrompt);
  if (layers.persona) lines.push(`PERSONA: ${layers.persona}`);
  for (const [label, value] of layers.context) {
    lines.push(`CONTEXT: ${label} ${value}`.trim());
  }
  if (layers.format) lines.push(`FORMAT: ${layers.format}`);
  for (const rule of layers.constraints) lines.push(`CONSTRAINT: ${rule}`);
  return lines.join('\n');
}

// --- memory: concatenation with formatting ---------------------------------
// The last N saved messages are written above the new question and sent as
// one question, so askAiText() is unchanged and the whole text goes through
// the existing question safety check.
library.commands.turnOnMemory = count => {
  const n = Math.round(Number(count) || 0);
  memory.max = Math.max(0, Math.min(MAX_MEMORY_MESSAGES, n));
};

function memoryText(messages, question) {
  if (!messages.length) return question;
  const lines = messages.map(
    m => `${m.role === 'user' ? 'User' : 'AI'}: ${m.content}`
  );
  return (
    `Earlier messages in this chat:\n${lines.join('\n')}\n\n` +
    `New message:\n${question}`
  );
}

/** Drop the oldest messages until the question fits the 1000-character clip. */
function withMemory(question) {
  let messages = memory.max ? memory.messages.slice(-memory.max) : [];
  while (
    messages.length &&
    memoryText(messages, question).length > MAX_PROMPT_CHARACTERS
  ) {
    messages = messages.slice(1);
  }
  return memoryText(messages, question);
}

function remember(question, answer) {
  if (!memory.max) return;
  memory.messages.push(
    {role: 'user', content: question},
    {role: 'assistant', content: answer}
  );
}

// --- change the existing ask AI command --------------------------------------
library.commands.askAI = (promptText, variableName, setterCallback) => {
  const question = String(promptText ?? '');
  askAi(variableName, setterCallback, () =>
    askAiText(withMemory(question), composeStudentSystemPrompt()).then(text => {
      remember(question, text);
      return text;
    })
  );
};
// askAIWithChoices: use composeStudentSystemPrompt() for systemPrompt. Answer-
// choice checks get no memory and are not saved, so checks like "Is this a
// yes-or-no question?" don't fill the chat.

// --- one-step ask: [sprite] say AI answer to [ ] ------------------------------
// No variable and no "when answered" event. One call at a time per block, like
// askAi()'s one-per-variable rule. Shows the answer for 8 seconds, like gamelab_spriteSayTime.
const sayPending = new Set();
library.commands.sayAiAnswer = (spriteArg, promptText) => {
  const key = JSON.stringify(spriteArg);
  if (sayPending.has(key) || !canAskAi()) return;
  sayPending.add(key);
  const question = String(promptText ?? '');
  getStore().dispatch(askAiPending());
  askAiText(withMemory(question), composeStudentSystemPrompt())
    .then(
      text => {
        if (!isCurrentRun()) return;
        remember(question, text);
        sayForSprite(spriteArg, text, 8); // engineering: the gamelab_spriteSayTime runtime call
      },
      error => {
        if (isCurrentRun()) getStore().dispatch(askAiFailed(askAiErrorMessage(error)));
      }
    )
    .finally(() => {
      sayPending.delete(key);
      if (!sayPending.size && !pending.size && isCurrentRun()) {
        getStore().dispatch(askAiAnswered());
      }
    });
};

// --- CHANGED: plain say takes a value -----------------------------------------
// gamelab_spriteSay is a pool block. Its config gets {"name": "SPEECH",
// "field": false}, as gamelab_spriteSayTime already has. No engine change.

// --- text check: [text] contains [part] (the rule option for routing) --------
// Could also ship as interpreted helperCode, like other lab blocks.
// A plain substring check, like String includes(): capital letters matter,
// and empty text is in every text.
library.commands.textContains = (text, part) =>
  String(text ?? '').includes(String(part ?? ''));

// --- parked (not proposed) ------------------------------------------------------
// add to history / include last N messages: replaced by turn on memory.
// first sentence / characters: no lesson or project step uses them. Routing
// uses ask AI with answer choices (AI) or contains (rule), then if ... =.
