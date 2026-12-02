# Create new blocks <span class="status tested">Tested</span>

Can a levelbuilder make a brand-new block for Sprite Lab 2? Yes, as a block in a Level Builder block pool. On 2026-12-01 a new pool of eight blocks was made, used in starter code, saved, and shown in a student toolbox. See [Prompt blocks](prompt-blocks/index.md) for those blocks.

## Where blocks come from

Sprite Lab 2 gets blocks from two places:

| Source | Who can add one | In the toolbox? |
|---|---|---|
| Lab-owned blocks (names start `spritelab2_`), written in the lab's code | Engineers only | Yes |
| **Block pools** (names like `gamelab_…`), edited in Level Builder | Levelbuilders | In a level's own toolbox, yes. In the default toolbox and the editors' flyouts, only the 25 on the lab's allowlist. |

The allowlist is `SUPPORTED_SHARED_BLOCK_TYPES` in the lab's code (`apps/src/p5lab/spritelab/lab2/blockly/toolbox/supportedSharedBlocks.ts`). It decides what the default toolbox and the start mode and toolbox mode flyouts offer. A level's own toolbox keeps every block the level loads, so a new pool block reaches students once it's added there (step 6 below).

<details class="info" markdown>
<summary>What was tested</summary>

- A level's pool blocks are all **loaded**, including ones not on the allowlist (checked: `gamelab_changePropBy`, `gamelab_bounceOff`, `gamelab_setPromptWith2Choices`).
- A non-allowlisted pool block **runs** when it is in the code (2026-11-25).
- A **new pool** with new blocks loads in a level that lists it, runs, and survives a save and reload of the starter code (2026-12-01).
- New pool blocks placed in a level's **own toolbox** show in the student view, in the categories and order they were placed (2026-12-01).
- Helper code runs before the program on every run, so a block can keep state for one run. It can also wrap a lab command, for example `set system prompt` or `ask AI` (2026-12-01).

</details>

## The block editor

Pools are listed at `/pools`. Each pool's blocks are at `/pools/{pool}/blocks`, and **Create a New Block** opens `/pools/{pool}/blocks/new`. The form has:

| Field | What goes in it |
|---|---|
| Pool name | The pool. Sprite Lab levels use **GamelabJr** (see the level's **Block Pools** setting). A new pool starts when you open `/pools/{new name}/blocks/new` and save a block. |
| Category | The toolbox category, for example `Sprites`. |
| Name | The block type. By convention it starts with the pool's prefix, for example `MyPool_myBlock` (GamelabJr uses `gamelab_`). |
| Config | JSON describing the block (example below). |
| Helper code | JavaScript that defines the function the block calls. |

The page shows a live **Block Preview** and the **Generated Code**, and checks the config ("Config and helper code appear valid."). An existing block's edit page has **Update Block**, **Save as Clone** and **Delete Block**.

Example config, from the existing `gamelab_spriteSayTime` block:

```json title="Config"
{
  "func": "spriteSayTime",
  "blockText": "{SPRITE}say{TEXT1}for{NUM}seconds",
  "args": [
    {"name": "SPRITE", "type": "Sprite"},
    {"name": "TEXT1", "field": false},
    {"name": "NUM", "type": "Number", "field": false}
  ],
  "style": "default"
}
```

`blockText` places each `{ARG}` slot in the sentence. `func` is the function the block calls. Other keys: `returnType` (for example `"Boolean"`) makes a value block, `inline` (default `true`), and `style` (`default`, `text_blocks`, `logic_blocks` and so on). There is no `tooltip` key.

Rules for **Helper code**:

- It must define `func`. The form won't save a block whose function isn't there, even one the lab already has, such as `spriteSay`: write a small function that calls it.
- Write ES5 only (the lab's interpreter): `var` and `function`, no arrow functions, `let`, template strings or `Map`.
- The lab puts every block's helper code from every pool the level lists in front of the program, in block-name order, on every run. Names you define are shared by all of them, so start them with the pool name.
- An empty slot arrives as `undefined`. Turn it into `''` before using it.

!!! warning "Pools are shared"
    A block pool is shared by every level that uses it, across all courses, so a new block in **GamelabJr** shows up for everyone who edits Sprite Lab levels. Make a pool of your own for a unit's blocks, and agree on its name with the Student Learning team. Never edit or delete an existing pool block.

## Add a pool block to a level

1. Make the block (see above) and check the Block Preview and Generated Code.
2. On the level's edit page, add the pool to **Block Pools** (keep GamelabJr).
3. Open start mode. The flyout doesn't list the new block, so add it with the console:

    ```js title="Console"
    Blockly.serialization.blocks.append({type: 'MyPool_myBlock', x: 300, y: 40},
      Blockly.getMainWorkspace())
    ```

4. Snap it into **when run**, press **Run scene**, and check it works. Wait a few seconds after a change made with the console, then **Save**. Reload to check it came back.
5. Open toolbox mode (`/levels/{id}/edit_blocks/toolbox_blocks`). It shows the level's toolbox as one column of category blocks, each followed by its blocks, and saves them top to bottom. A level with no toolbox of its own shows students no toolbox at all, so build one here first.
6. Add the block under the block it should follow, moving everything below it down, then wait a few seconds and **Save**:

    ```js title="Console"
    const ws = Blockly.getMainWorkspace();
    const after = ws.getTopBlocks(true).find(b => b.type === 'spritelab2_setSystemPrompt');
    const block = ws.newBlock('MyPool_myBlock');
    block.initSvg();
    block.render();
    const y = after.getRelativeToSurfaceXY().y + after.getHeightWidth().height + 12;
    const gap = block.getHeightWidth().height + 12;
    ws.getTopBlocks(false).forEach(b => {
      if (b !== block && b.getRelativeToSurfaceXY().y >= y - 1) b.moveBy(0, gap);
    });
    block.moveBy(-block.getRelativeToSurfaceXY().x, y - block.getRelativeToSurfaceXY().y);
    ```

7. Open the student view (`/levels/{id}`) and check each category's blocks and order.
