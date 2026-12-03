# Archived: For engineers

Removed from `docs/prompt-blocks/index.md` on 2026-12-02. How to build blocks into the lab is engineering's call, so the guide doesn't tell them how. This folder is outside `docs/`, so the site doesn't publish it. The text below is unchanged from the page.

---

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
