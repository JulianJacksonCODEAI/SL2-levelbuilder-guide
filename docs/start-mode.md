# Start mode

Start mode is the page where you build a level's starter code: `/levels/{level ID}/edit_blocks/start_sources`. The yellow bar says "You are editing start sources." Click **Save** at the top, then open the level and click **Start Over** to see the change. Steps: [Starter code and toolbox](starter-code-and-toolbox.md).

## What its toolbox shows

<span class="status tested">Tested</span> 2026-12-09

Start mode **doesn't show the level's toolbox**. It shows the lab's default toolbox:

- Every Sprite Lab 2 block, in the default categories: Behaviors, Sprites, Events, World, Location, Game Design, AI, Math, Logic, Loops, Text, Colour, Variables, Functions.
- Only 25 blocks from the shared **GamelabJr** pool. The lab's code sets the list.
- **No blocks from any other pool**, such as a unit's own pool. They're loaded, and they run in the starter code, but they aren't in the toolbox.

This is the same on every level, including one made with **Clone**. A clone keeps its block pools and its toolbox, and students get every block in it. Only start mode leaves pool blocks out.

To build a smaller toolbox for students, see [Reduced toolbox](reduced-toolbox.md). To see the toolbox students get, open the level view (`/levels/{level ID}`), not start mode.

<details class="info" markdown>
<summary>The 25 GamelabJr blocks start mode shows</summary>

`gamelab_setBackground`, `gamelab_setBackgroundImageAs`, `gamelab_setForegroundEffect`, `gamelab_setPrompt`, `gamelab_setPromptWithChoices`, `gamelab_allSpritesWithAnimation`, `gamelab_destroy`, `gamelab_makeBurst`, `gamelab_makeNewSpriteAnon`, `gamelab_makeSpritesGrid`, `gamelab_moveBackward`, `gamelab_moveForward`, `gamelab_moveInDirection`, `gamelab_setProp`, `gamelab_spriteSay`, `gamelab_spriteSayTime`, `gamelab_location_picker`, `gamelab_atTime`, `gamelab_checkTouching`, `gamelab_everyInterval`, `gamelab_spriteClicked`, `gamelab_whenPromptAnswered`, `gamelab_addBehaviorSimple`, `gamelab_hideVariable`, `gamelab_showVariable`

From `supportedSharedBlocks.ts` in the lab's code. Every other GamelabJr block is left out of start mode and the toolbox editor's flyout.

</details>

## Use the level's own toolbox in start mode

<span class="status tested">Tested</span> 2026-12-09

This loads the toolbox the level gives students into start mode, so you can drag its pool blocks into the starter code like any other block. It changes only the open tab: nothing is saved to the level, and a reload puts the default toolbox back. It stays when you change scenes.

1. Open start mode and click the **Code** tab.
2. Press ++f12++, open **Console** and run:

    ```js title="Console"
    {
      const id = location.pathname.split('/')[2];
      const props = await (await fetch(`/levels/${id}/level_properties`)).json();
      Blockly.getMainWorkspace().updateToolbox((props[id] || props).toolboxDefinition);
    }
    ```

3. Drag the blocks you need into the starter code, then click **Save**.

If the level's toolbox has no pool blocks yet, add them first: [Create new blocks, step 3](create-new-blocks.md#3-add-it-to-a-toolbox). If it has no **Functions** category, start mode won't either until you reload, so build functions first.

To place one pool block without changing the toolbox, add it with the console instead:

```js title="Console"
Blockly.serialization.blocks.append({type: 'AIDSC2Blocks_setPersona', x: 300, y: 40},
  Blockly.getMainWorkspace())
```

## Pool blocks you can use

These blocks are in the `AIDSC2Blocks` pool. They're tested in Level Builder but aren't lab blocks yet, so a lab update could change how they work. Add `AIDSC2Blocks` to the level's **Block Pools** (keep GamelabJr), then add the blocks to the level's toolbox. More: [Prompt blocks](prompt-blocks/index.md).

| Type | Block | Category | What it does |
|---|---|---|---|
| `AIDSC2Blocks_setPersona` | set persona to [PERSONA] | AI | Sets who the AI model acts as. Joined into the system prompt with the other prompt layers. |
| `AIDSC2Blocks_addContext` | add context [LABEL] [VALUE] | AI | Adds a labelled fact to the system prompt. |
| `AIDSC2Blocks_setOutputFormat` | set output format to [FORMAT] | AI | Says how answers should look, such as one short sentence. |
| `AIDSC2Blocks_addConstraint` | add constraint [RULE] | AI | Adds a rule the answer must follow. |
| `AIDSC2Blocks_turnOnMemory` | turn on memory: keep last [MESSAGES] messages | AI | From here on, each ask AI also sends the last N questions and answers. 0 turns memory off. |
| `AIDSC2Blocks_clearMemory` | clear memory | AI | Forgets the saved messages, so the next ask AI starts a fresh chat. Memory stays on. |
| `AIDSC2Blocks_sayAiAnswer` | [SPRITE] say AI answer to [PROMPT] | AI | Asks the AI model and shows the answer in the sprite's speech bubble for 8 seconds, in one block. |
| `AIDSC2Blocks_spriteSayValue` | [SPRITE] say [SPEECH] | Sprites | A say block that takes a variable, such as the AI answer. |
| `AIDSC2Blocks_textContains` | [TEXT] contains [PART] | Text | True when the text has the part in it. For rule checks next to ask AI with answer choices. |

A list of these blocks for tools that help build levels is at [data/blocks.json](data/blocks.json). It's updated when a block is added to a pool.
