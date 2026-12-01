# Prompt blocks (proposal) <span class="status tested">Tested as pool blocks</span>

New Sprite Lab 2 blocks for the AI in Your Program unit: prompt layers, memory, a one-step ask, a text check, and a `say` that takes a variable. They come from the "Possible GenAI Prompting Techniques" section of the AI Discoveries Development Playbook board.

All eight run in Sprite Lab 2 today as Level Builder **pool blocks** (pool `AIDSC2Blocks`). They were tested on 2026-12-01 with the real AI, saved in a test level, and shown in a student toolbox. They aren't lab blocks yet: for launch, engineering would still build them into the lab (see [For engineers](#for-engineers)). The same ideas can also be built with today's blocks; see [Works today](#works-today-no-new-blocks).

## Links

| What | Link |
|---|---|
| Playground: drag the blocks and see everything sent to the AI (answers are simulated) | [Open the playground](playground.html) |
| Pool block code: config and helper code for all eight | [Pool block code](#pool-block-code) |
| Block definitions, in the lab's own format | [spritelab2-prompt-blocks.ts](spritelab2-prompt-blocks.ts) |
| Runtime sketch for `SpriteLab2Engine.js` (not tested in the lab) | [engine-commands-sketch.js](engine-commands-sketch.js) |
| Tested in Level Builder. Pool blocks: scenes **Prompt layers (pool)** and **More blocks (pool)**. Today's blocks: **Workaround test** and **Project (workaround)** | Ask the curriculum team for the test level |

## The blocks

| Block | Used in | Replaces |
|---|---|---|
| ![set persona to](../images/blocks/set-persona-light.png#only-light){ .block loading=lazy }![set persona to](../images/blocks/set-persona-dark.png#only-dark){ .block loading=lazy }<br><code>AIDSC2Blocks_setPersona</code> | Lessons 5–7, project | `join` to build the system prompt |
| ![add context](../images/blocks/add-context-light.png#only-light){ .block loading=lazy }![add context](../images/blocks/add-context-dark.png#only-dark){ .block loading=lazy }<br><code>AIDSC2Blocks_addContext</code> | Lessons 5–7, project | `join` plus extra variables for facts |
| ![set output format to](../images/blocks/set-output-format-light.png#only-light){ .block loading=lazy }![set output format to](../images/blocks/set-output-format-dark.png#only-dark){ .block loading=lazy }<br><code>AIDSC2Blocks_setOutputFormat</code> | Lesson 6, project | `join` for format text |
| ![add constraint](../images/blocks/add-constraint-light.png#only-light){ .block loading=lazy }![add constraint](../images/blocks/add-constraint-dark.png#only-dark){ .block loading=lazy }<br><code>AIDSC2Blocks_addConstraint</code> | Lessons 6 and 10, project | `join` for rules |
| ![turn on memory: keep last 6 messages](../images/blocks/turn-on-memory-light.png#only-light){ .block loading=lazy }![turn on memory: keep last 6 messages](../images/blocks/turn-on-memory-dark.png#only-dark){ .block loading=lazy }<br><code>AIDSC2Blocks_turnOnMemory</code> | Lessons 5 and 10, project hints | a chat-log variable, `join` and re-sending by hand |
| ![sprite say AI answer to](../images/blocks/say-ai-answer-light.png#only-light){ .block loading=lazy }![sprite say AI answer to](../images/blocks/say-ai-answer-dark.png#only-dark){ .block loading=lazy }<br><code>AIDSC2Blocks_sayAiAnswer</code> | Lessons 1–2, project hints | events and variables in Lessons 1–2 |
| ![sprite say, with a variable](../images/blocks/sprite-say-value-light.png#only-light){ .block loading=lazy }![sprite say, with a variable](../images/blocks/sprite-say-value-dark.png#only-dark){ .block loading=lazy }<br><code>AIDSC2Blocks_spriteSayValue</code> | Lesson 4 onward, project | the "use `say … for … seconds`" teaching tip |
| ![text contains](../images/blocks/text-contains-light.png#only-light){ .block loading=lazy }![text contains](../images/blocks/text-contains-dark.png#only-dark){ .block loading=lazy }<br><code>AIDSC2Blocks_textContains</code> | Lesson 7, project guesses | nothing: it adds the rule option next to `ask AI with answer choices` |

Each block is either used in the unit project or removes a lot of load in Lessons 1–2. Routing uses the existing `ask AI with answer choices`, which always returns one of the choices, and `if … =`.

The pool's `say` is a second block. Plain `say` (`gamelab_spriteSay`) belongs to the shared GamelabJr pool, so changing it is a request to that pool's owners.

Set aside: `add to history` / `include last … messages` (replaced by `turn on memory`), `first sentence of` and `characters … of` (no lesson or project step uses them).

## Use the pool blocks in a level

1. On the level's edit page, add `AIDSC2Blocks` to **Block Pools** (keep GamelabJr). Every block in the pool now loads with the level, and its helper code runs before the program.
2. **Starter code:** the start mode toolbox doesn't list pool blocks, so place them with the console (see [Create new blocks](../create-new-blocks.md#add-a-pool-block-to-a-level)).
3. **Toolbox:** the toolbox editor's flyout doesn't offer them either, but a level's own toolbox shows any pool block the level loads. Add them in toolbox mode with the console and **Save**, then check the order in the student view. Copying a toolbox that already has them is easier.
4. The lab adds a **Platform** and a **Story** category to every toolbox, and both include plain `say`.

!!! warning "Before you use them with students"
    The pool blocks change two lab commands for every level that lists the pool: `set system prompt` (the prompt layers join into it) and `ask AI` (memory). With memory off, `ask AI` works as it does today. A lab update could break this without an error, which is why lab blocks are still the plan for launch.

## Pool block code

The pool form is at `/pools/AIDSC2Blocks/blocks/new`. Each block has a **Category**, a **Name**, a **Config** and **Helper code**. Helper code is ES5 (`var`, `function`, no arrow functions, `let` or template strings), and the form won't save a block whose `func` its helper code doesn't define.

The four prompt layers share the code in `AIDSC2Blocks_setPersona`. They join the student's part of the system prompt in this order, and reset on every run:

```text
<set system prompt text>
PERSONA: ...              set: the last one wins
CONTEXT: <label> <value>  add: the same label replaces its old value
FORMAT: ...               set: the last one wins
CONSTRAINT: ...           add: one line each, no duplicates
```

`AIDSC2Blocks_turnOnMemory` holds the memory code that `AIDSC2Blocks_sayAiAnswer` also uses. It writes the last N questions and answers above each new question, and the oldest drop off to fit the 1000-character limit.

<details class="note" markdown>
<summary><code>AIDSC2Blocks_setPersona</code> (category AI)</summary>

```json title="Config"
{
  "func": "setPersona",
  "blockText": "set persona to {PERSONA}",
  "args": [{"name": "PERSONA", "type": "String"}],
  "style": "default"
}
```

```js title="Helper code"
// AIDSC2Blocks prompt layers. Shared by setPersona, addContext,
// setOutputFormat and addConstraint (keep this block in the pool).
// Joins the system prompt in this order:
//   <set system prompt text>
//   PERSONA: ...              set: the last one wins
//   CONTEXT: <label> <value>  add: the same label replaces its old value
//   FORMAT: ...               set: the last one wins
//   CONSTRAINT: ...           add: one line each, no duplicates
// `set system prompt` is rerouted here so it becomes the top line instead of
// replacing the layers. Resets on every run, like the lab's system prompt.
var AIDSC2_layers = {
  systemPrompt: '',
  persona: '',
  contextLabels: [],
  contextValues: [],
  format: '',
  constraints: []
};
var AIDSC2_labSetSystemPrompt = setSystemPrompt;
function AIDSC2_text(value) {
  return value === undefined || value === null ? '' : String(value);
}
function AIDSC2_updateSystemPrompt() {
  var layers = AIDSC2_layers;
  var lines = [];
  var i;
  if (layers.systemPrompt) {
    lines.push(layers.systemPrompt);
  }
  if (layers.persona) {
    lines.push('PERSONA: ' + layers.persona);
  }
  for (i = 0; i < layers.contextLabels.length; i++) {
    lines.push(('CONTEXT: ' + layers.contextLabels[i] + ' ' + layers.contextValues[i]).trim());
  }
  if (layers.format) {
    lines.push('FORMAT: ' + layers.format);
  }
  for (i = 0; i < layers.constraints.length; i++) {
    lines.push('CONSTRAINT: ' + layers.constraints[i]);
  }
  AIDSC2_labSetSystemPrompt(lines.join('\n'));
}
setSystemPrompt = function (text) {
  AIDSC2_layers.systemPrompt = AIDSC2_text(text);
  AIDSC2_updateSystemPrompt();
};
function setPersona(text) {
  AIDSC2_layers.persona = AIDSC2_text(text);
  AIDSC2_updateSystemPrompt();
}
```

</details>

<details class="note" markdown>
<summary><code>AIDSC2Blocks_addContext</code> (category AI)</summary>

```json title="Config"
{
  "func": "addContext",
  "blockText": "add context {LABEL} {VALUE}",
  "args": [
    {"name": "LABEL", "type": "String", "field": true},
    {"name": "VALUE"}
  ],
  "inline": true,
  "style": "default"
}
```

```js title="Helper code"
// AIDSC2Blocks: add context. Uses the prompt-layer code in
// AIDSC2Blocks_setPersona. The same label replaces its old value.
function addContext(label, value) {
  var layers = AIDSC2_layers;
  var key = AIDSC2_text(label);
  var i = layers.contextLabels.indexOf(key);
  if (i < 0) {
    layers.contextLabels.push(key);
    layers.contextValues.push(AIDSC2_text(value));
  } else {
    layers.contextValues[i] = AIDSC2_text(value);
  }
  AIDSC2_updateSystemPrompt();
}
```

</details>

<details class="note" markdown>
<summary><code>AIDSC2Blocks_setOutputFormat</code> (category AI)</summary>

```json title="Config"
{
  "func": "setOutputFormat",
  "blockText": "set output format to {FORMAT}",
  "args": [{"name": "FORMAT", "type": "String"}],
  "style": "default"
}
```

```js title="Helper code"
// AIDSC2Blocks: set output format. Uses the prompt-layer code in
// AIDSC2Blocks_setPersona. The last one wins.
function setOutputFormat(text) {
  AIDSC2_layers.format = AIDSC2_text(text);
  AIDSC2_updateSystemPrompt();
}
```

</details>

<details class="note" markdown>
<summary><code>AIDSC2Blocks_addConstraint</code> (category AI)</summary>

```json title="Config"
{
  "func": "addConstraint",
  "blockText": "add constraint {RULE}",
  "args": [{"name": "RULE", "type": "String"}],
  "style": "default"
}
```

```js title="Helper code"
// AIDSC2Blocks: add constraint. Uses the prompt-layer code in
// AIDSC2Blocks_setPersona. Each rule is added once.
function addConstraint(text) {
  var rule = AIDSC2_text(text);
  if (rule && AIDSC2_layers.constraints.indexOf(rule) < 0) {
    AIDSC2_layers.constraints.push(rule);
  }
  AIDSC2_updateSystemPrompt();
}
```

</details>

<details class="note" markdown>
<summary><code>AIDSC2Blocks_turnOnMemory</code> (category AI)</summary>

```json title="Config"
{
  "func": "turnOnMemory",
  "blockText": "turn on memory: keep last {MESSAGES} messages",
  "args": [{"name": "MESSAGES", "type": "Number"}],
  "inline": true,
  "style": "default"
}
```

```js title="Helper code"
// AIDSC2Blocks memory. Shared by turnOnMemory and sayAiAnswer.
// From turnOnMemory on, each ask AI also sends the last N messages
// (questions and answers), written above the new question:
//   Earlier messages in this chat:
//   User: ...
//   AI: ...
//
//   New message:
//   <the question>
// 0 turns memory off (the default, as the lab works today). The oldest
// messages drop off so the question fits the lab's 1000-character limit.
// ask AI with answer choices is not changed and not saved.
// Resets on every run.
var AIDSC2_memory = {max: 0, messages: []};
var AIDSC2_MAX_MEMORY = 10;
var AIDSC2_MAX_PROMPT = 1000;
var AIDSC2_labAskAI = askAI;
function AIDSC2_memoryText(messages, question) {
  if (!messages.length) {
    return question;
  }
  var lines = [];
  for (var i = 0; i < messages.length; i++) {
    lines.push((messages[i].role === 'user' ? 'User: ' : 'AI: ') + messages[i].content);
  }
  return 'Earlier messages in this chat:\n' + lines.join('\n') +
    '\n\nNew message:\n' + question;
}
function AIDSC2_withMemory(question) {
  var max = AIDSC2_memory.max;
  var messages = max ? AIDSC2_memory.messages.slice(-max) : [];
  while (messages.length &&
      AIDSC2_memoryText(messages, question).length > AIDSC2_MAX_PROMPT) {
    messages = messages.slice(1);
  }
  return AIDSC2_memoryText(messages, question);
}
function AIDSC2_remember(question, answer) {
  if (AIDSC2_memory.max) {
    AIDSC2_memory.messages.push({role: 'user', content: question});
    AIDSC2_memory.messages.push({role: 'ai', content: String(answer)});
  }
}
askAI = function (promptText, variableName, setter) {
  var question = promptText === undefined || promptText === null ? '' : String(promptText);
  AIDSC2_labAskAI(AIDSC2_withMemory(question), variableName, function (answer) {
    AIDSC2_remember(question, answer);
    if (setter) {
      setter(answer);
    }
  });
};
function turnOnMemory(count) {
  var n = Math.round(Number(count) || 0);
  AIDSC2_memory.max = Math.max(0, Math.min(AIDSC2_MAX_MEMORY, n));
}
```

</details>

<details class="note" markdown>
<summary><code>AIDSC2Blocks_sayAiAnswer</code> (category AI)</summary>

```json title="Config"
{
  "func": "sayAiAnswer",
  "blockText": "{SPRITE} say AI answer to {PROMPT}",
  "args": [
    {"name": "SPRITE", "type": "Sprite"},
    {"name": "PROMPT", "type": "String"}
  ],
  "inline": true,
  "style": "default"
}
```

```js title="Helper code"
// AIDSC2Blocks: [sprite] say AI answer to [ ]. Asks the AI and shows the
// answer in the sprite's speech bubble when it arrives: no variable and no
// "when answered" event. The blocks below it don't wait.
// It goes through ask AI, so the prompt layers and memory apply.
// One question at a time per sprite, like ask AI's one per variable.
function sayAiAnswer(sprite, promptText) {
  askAI(promptText, 'AIDSC2_say_' + JSON.stringify(sprite), function (answer) {
    spriteSay(sprite, answer);
  });
}
```

</details>

<details class="note" markdown>
<summary><code>AIDSC2Blocks_spriteSayValue</code> (category Sprites)</summary>

```json title="Config"
{
  "func": "spriteSayValue",
  "blockText": "{SPRITE} say {SPEECH}",
  "args": [
    {"name": "SPRITE", "type": "Sprite"},
    {"name": "SPEECH"}
  ],
  "inline": true,
  "style": "default"
}
```

```js title="Helper code"
// AIDSC2Blocks: [sprite] say [ ] that takes a variable. Calls the same lab
// command as the GamelabJr pool's plain say (spriteSay), but SPEECH is a
// value input, as in say ... for ... seconds, so a variable like aiAnswer
// plugs in. The bubble lasts as long as plain say's.
function spriteSayValue(sprite, speech) {
  spriteSay(sprite, speech === undefined || speech === null ? '' : String(speech));
}
```

</details>

<details class="note" markdown>
<summary><code>AIDSC2Blocks_textContains</code> (category Text)</summary>

```json title="Config"
{
  "func": "textContains",
  "blockText": "{TEXT} contains {PART}",
  "args": [
    {"name": "TEXT", "type": "String"},
    {"name": "PART", "type": "String"}
  ],
  "returnType": "Boolean",
  "inline": true,
  "style": "text_blocks"
}
```

```js title="Helper code"
// AIDSC2Blocks: [text] contains [ ]. True if the text has the other text
// in it, exactly as typed: a plain substring check, like JavaScript's
// includes(). Capital letters matter ("Book" doesn't contain "book"), and
// empty text is in every text.
// The rule option for routing typed text: if userMessage contains "book".
function textContains(text, part) {
  var whole = text === undefined || text === null ? '' : String(text);
  var piece = part === undefined || part === null ? '' : String(part);
  return whole.indexOf(piece) >= 0;
}
```

</details>

## Test results

Tested on 2026-12-01 in Level Builder with the real AI. Both test scenes survive a save and reload with no unknown blocks.

| Block | Test | Result |
|---|---|---|
| The four prompt layers | `set system prompt`, then each layer, then `ask AI "Are you a zookeeper?"` | The AI got every line in order. The same context label replaced its old value, and a repeated constraint was added once. 3 of 3 answers started with "Yes" and never said "zookeeper". |
| `turn on memory` (6) | "My name is Sam and my favorite animal is the otter." then "What is my name and my favorite animal?" | The second question went out with the first question and answer above it, and got "Your name is Sam and your favorite animal is the otter." |
| `turn on memory` (0) | The same program | The questions went out unchanged: "I do not know your name or your favorite animal." |
| `say AI answer to` | "Which animal did I name? Answer with one word." after the two questions above | The bubble said "You named the otter." The question carried all 4 earlier messages. |
| `say [ ]` with a variable | `say [reply]`, and `say [userMessage contains "book"]` | Showed the AI's answer, then `true` or `false`. |
| `contains` | "I want a book please" with "book", "I want A BOOK please" with "book", and an empty slot | `true`, `false`, `true`: a plain substring check, so capital letters matter |
| Student toolbox | A level toolbox with all eight added | All eight show (AI, Sprites, Text), and every other category kept its order. |

## How to build a lab block

For launch, each block becomes a lab block that engineering adds to Sprite Lab 2.

1. Open [Blockly Developer Tools](https://raspberrypifoundation.github.io/blockly-samples/examples/developer-tools/index.html). It runs online with nothing to install, and it saves blocks in your browser.
2. Add the block's inputs and fields, and pick its shape: a stack block (`previousStatement`/`nextStatement`) or a value block (`output`).
3. Export the **JSON** block definition and the **JavaScript** code stub.
4. Make three changes for Sprite Lab 2:
    - Name it `spritelab2_…`.
    - Replace `colour` with the lab's `style` (`BlockStyles.DEFAULT` for AI blocks, `BlockStyles.TEXT` for text blocks).
    - Change the code stub to call a lab command, as `set system prompt` does: `setSystemPrompt(...)`.
5. Try the block in the playground, then hand the definition to engineering.

Level Builder's `/pools` editor uses a different format (`blockText` and `args`). See [Pool block code](#pool-block-code) and [Create new blocks](../create-new-blocks.md).

## For engineers

What the pool version still needs from engineering, smallest first:

1. **Allowlist the pool.** `SUPPORTED_SHARED_BLOCK_TYPES` (`toolbox/supportedSharedBlocks.ts`) filters the default toolbox and the toolbox editor's flyout to 25 pool blocks, so levelbuilders can't drag `AIDSC2Blocks_*` into a toolbox. A level's own toolbox already keeps them (`filterToolboxToRegisteredBlocks`). Add the eight types, or allow every block of a pool the level lists.
2. **Hide the AI pool blocks when AI is off.** `withoutAiBlocks` (`toolbox/aiBlocks.ts`) strips only `AI_BLOCK_TYPES`, so the six AI pool blocks would still show. They fail safely: each one goes through `setSystemPrompt` or `askAI`, so `canAskAi()` shows the refusal.
3. **Plain `say` takes a value.** `gamelab_spriteSay` has `SPEECH` as a field. Making it `"field": false`, as `gamelab_spriteSayTime` has for `TEXT1`, removes the need for the pool's second `say`. This is the GamelabJr pool owners' call.
4. **Port to lab blocks before launch.** The pool versions reassign command globals (`setSystemPrompt`, `askAI`) in the interpreter, and pool configs have no `tooltip` key or path through `localizeBlocks.ts`. The pool helper code is the tested reference for how each block should behave.

For the lab blocks, the model is `apps/src/p5lab/spritelab/lab2/blockly/blockDefinitions/setSystemPrompt.ts`. Each new block is `{definition, generator}`, the same as that file.

- Add each block to `labBlockDefinitions` in `blockDefinitions/index.ts`.
- Put the AI blocks in `AI_BLOCK_TYPES` (`toolbox/aiBlocks.ts`) and `contains` in the Text category.
- Add the commands to `SpriteLab2Engine.js` next to `library.commands.setSystemPrompt`, in the same per-run closure, so everything resets on Run.
- The prompt blocks add labeled lines (PERSONA, CONTEXT, FORMAT, CONSTRAINT) after the student's `set system prompt` text. `buildSystemPrompt()` still puts the lab's hidden rules first.
- Memory needs no change to `ai/text/askAi.ts`. The last few questions and answers are written above the new question, and the oldest drop off to fit the 1000-character limit. Answer-choice checks aren't saved.
- Plain `say` (`gamelab_spriteSay`) is a shared pool block. The change is `{"name": "SPEECH", "field": false}`.
- Add block text and tooltips to localization.

## Works today, no new blocks

Tested on 2026-11-30 in Level Builder with the real AI:

| Pattern | Built with | Result |
|---|---|---|
| Prompt layers | Variables `persona`, `facts` and `rule`; a locked, collapsed function joins them into `set system prompt` | Answers used the facts and kept to one sentence |
| Memory | A `chat_log` variable added to after each answer, newest first, and sent with each call | "What is my name?" after "My name is Sam" got "Your name is Sam" |
| One-block ask | `ask AI … for variable aiAnswer` with the variable already picked, plus a locked `when aiAnswer answered → say` stack | The sprite said the answer |

The **Project (workaround)** scene is the unit project's starter rebuilt this way. Students set `persona`, `facts` and `rule` instead of building `my_prompt` with `join`. Memory is part of the system prompt, so hints don't repeat and the AI remembers the player's name. The 10 functions students don't edit are collapsed and locked. The 6 they edit stay open: `check_question`, `give_hint`, `make_a_guess`, `hint_by_rule`, `hint_by_AI` and `guess_by_rule`.

## Seen during the tests

- Answers sometimes show twice in the bubble. On 2026-12-01, 4 of the 8 answers checked came back doubled from the AI service itself, and memory saves the doubled text.
- 1 call in about 10 hit the 15-second limit and stopped the game (2026-11-30).
- The lab's hidden rule "If the question has no sensible answer, say so" turned the statement "My name is Sam…" into "There is no sensible answer to that." in 1 of 2 runs. Memory still worked. Start memory demos with a question.
- With memory on, the whole question (earlier messages too) goes through the question safety check.
- In start mode, the live preview doesn't show speech bubbles that come from `when [v] answered`. Press **Run scene** to see them.
- `turn on memory`, `say AI answer to` and `add context` are wider than the toolbox flyout, so their ends are cut off until dragged out.

The double answers and the time limit are described on [AI blocks](../reference/ai-blocks.md).

## Still open

- Output format: the lab's hidden rules allow only plain sentences under 150 characters, so a format like "a numbered list" won't work. Keep the rules, or loosen them when a format block is used?
- Is a `clear memory` block needed, for example to start a new round?
- Should memory carry over when the game goes to another scene? The pool version resets on each run.
- Should the prompt layers apply to `ask AI with answer choices`? In the pool version they do.
- Do the blocks go in the AI category or a new Prompt category?
