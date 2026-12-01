# Prompt blocks (proposal) <span class="status unverified">Not in the lab yet</span>

New Sprite Lab 2 blocks for the AI in Your Program unit: prompt layers, memory, a one-step ask, a text check, and one change to `say`. They come from the "Possible GenAI Prompting Techniques" section of the AI Discoveries Development Playbook board. None of them are in the lab yet. The same ideas can already be built with today's blocks; see [Works today](#works-today-no-new-blocks).

## Links

| What | Link |
|---|---|
| Playground: drag the blocks and see everything sent to the AI (answers are simulated) | [Open the playground](playground.html) |
| Block definitions, in the lab's own format | [spritelab2-prompt-blocks.ts](https://github.com/JulianJacksonCODEAI/SL2-levelbuilder-guide/blob/main/docs/prompt-blocks/spritelab2-prompt-blocks.ts) |
| Runtime sketch for `SpriteLab2Engine.js` (not tested in the lab) | [engine-commands-sketch.js](https://github.com/JulianJacksonCODEAI/SL2-levelbuilder-guide/blob/main/docs/prompt-blocks/engine-commands-sketch.js) |
| Tested in Level Builder with today's blocks: scenes **Workaround test** and **Project (workaround)** | [Level 105336 start code](https://levelbuilder-studio.code.org/levels/105336/edit_blocks/start_sources) |

## The blocks

| Block | Used in | Replaces |
|---|---|---|
| `set persona to [" "]` | Lessons 5–7, project | `join` to build the system prompt |
| `add context [label] [value]` | Lessons 5–7, project | `join` plus extra variables for facts |
| `set output format to [" "]` | Lesson 6, project | `join` for format text |
| `add constraint [" "]` | Lessons 6 and 10, project | `join` for rules |
| `turn on memory: keep last [6] messages` | Lessons 5 and 10, project hints | a chat-log variable, `join` and re-sending by hand |
| `[sprite] say AI answer to [" "]` | Lessons 1–2, project hints | events and variables in Lessons 1–2 |
| `[sprite] say [ ]` takes a variable (change to an existing block) | Lesson 4 onward, project | the "use `say … for … seconds`" teaching tip |
| `[text] contains [" "]` | Lesson 7, project guesses | nothing: it adds the rule option next to `ask AI with answer choices` |

Each block is either used in the Who Am AI? project or removes a lot of load in Lessons 1–2. Routing uses the existing `ask AI with answer choices`, which always returns one of the choices, and `if … =`.

Set aside: `add to history` / `include last … messages` (replaced by `turn on memory`), `first sentence of` and `characters … of` (no lesson or project step uses them).

## How to build a block

1. Open [Blockly Developer Tools](https://raspberrypifoundation.github.io/blockly-samples/examples/developer-tools/index.html). It runs online with nothing to install, and it saves blocks in your browser.
2. Add the block's inputs and fields, and pick its shape: a stack block (`previousStatement`/`nextStatement`) or a value block (`output`).
3. Export the **JSON** block definition and the **JavaScript** code stub.
4. Make three changes for Sprite Lab 2:
    - Name it `spritelab2_…`.
    - Replace `colour` with the lab's `style` (`BlockStyles.DEFAULT` for AI blocks, `BlockStyles.TEXT` for text blocks).
    - Change the code stub to call a lab command, as `set system prompt` does: `setSystemPrompt(...)`.
5. Try the block in the playground, then hand the definition to engineering.

Level Builder's `/pools` editor can't do this. It uses a different format, and only 25 allowlisted pool blocks show in the Sprite Lab 2 toolbox. See [Create new blocks](../create-new-blocks.md).

## For engineers

Model: `apps/src/p5lab/spritelab/lab2/blockly/blockDefinitions/setSystemPrompt.ts`. Each new block is `{definition, generator}`, the same as that file.

- Add each block to `labBlockDefinitions` in `blockDefinitions/index.ts`.
- Put the AI blocks in `AI_BLOCK_TYPES` (`toolbox/aiBlocks.ts`) and `contains` in the Text category.
- Add the commands to `SpriteLab2Engine.js` next to `library.commands.setSystemPrompt`, in the same per-run closure, so everything resets on Run.
- The prompt blocks add labeled lines (PERSONA, CONTEXT, FORMAT, CONSTRAINT) after the student's `set system prompt` text. `buildSystemPrompt()` still puts the lab's hidden rules first.
- Memory needs no change to `ai/text/askAi.ts`. The last few questions and answers are written above the new question, and the oldest drop off to fit the 1000-character limit. Answer-choice checks aren't saved.
- Plain `say` (`gamelab_spriteSay`) is a shared pool block. The change is `{"name": "TEXT", "field": false}`, as `gamelab_spriteSayTime` already has.
- Add block text and tooltips to localization.

## Works today, no new blocks

Tested on 2026-11-30 in level 105336 with the real AI:

| Pattern | Built with | Result |
|---|---|---|
| Prompt layers | Variables `persona`, `facts` and `rule`; a locked, collapsed function joins them into `set system prompt` | Answers used the facts and kept to one sentence |
| Memory | A `chat_log` variable added to after each answer, newest first, and sent with each call | "What is my name?" after "My name is Sam" got "Your name is Sam" |
| One-block ask | `ask AI … for variable aiAnswer` with the variable already picked, plus a locked `when aiAnswer answered → say` stack | The sprite said the answer |

The **Project (workaround)** scene is the Who Am AI? starter rebuilt this way. Students set `persona`, `facts` and `rule` instead of building `my_prompt` with `join`. Memory is part of the system prompt, so hints don't repeat and the AI remembers the player's name. The 10 functions students don't edit are collapsed and locked. The 6 they edit stay open: `check_question`, `give_hint`, `make_a_guess`, `hint_by_rule`, `hint_by_AI` and `guess_by_rule`.

Seen during the tests: answers sometimes show twice in the bubble, and 1 call in about 10 hit the 15-second limit and stopped the game. Both are described on [AI blocks](../reference/ai-blocks.md).

## Still open

- Output format: the lab's hidden rules allow only plain sentences under 150 characters, so a format like "a numbered list" won't work. Keep the rules, or loosen them when a format block is used?
- Is a `clear memory` block needed, for example to start a new round?
- Do the blocks go in the AI category or a new Prompt category?
