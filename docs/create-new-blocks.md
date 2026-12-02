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
- Every input kind on [Block config](reference/block-config.md), an event block, a block with blocks inside, `style` vs `color`, and a block with empty Helper code that calls a lab command (`showTitle`) were loaded into start mode and run. The form's messages were checked on an unsaved New Block page (2026-12-02).

</details>

## The block editor

Pools are listed at `/pools`. Each pool's blocks are at `/pools/{pool}/blocks`, and **Create a New Block** opens `/pools/{pool}/blocks/new`. The form has:

| Field | What goes in it |
|---|---|
| Pool name | The pool. Sprite Lab levels use **GamelabJr** (see the level's **Block Pools** setting). A new pool starts when you open `/pools/{new name}/blocks/new` and save a block. |
| Category | A label for the pool's block list. Sprite Lab 2 doesn't use it to place a new block: you add the block to the level's own toolbox (step 6 below). Use the category you'll put it in, for example `AI`. |
| Name | Filled in for you as `{pool}_{func}` when you type the config, for example `MyPool_myBlock` (GamelabJr uses `gamelab_`). This is the block type. |
| Config | JSON describing the block (example below). Every key is in [Block config](reference/block-config.md). |
| Helper code | JavaScript that defines the function the block calls. Leave it empty to call a lab command as it is. |

The page shows a live **Block Preview** and the **Generated Code**, and checks the config ("Config and helper code appear valid."). An existing block's edit page has **Update Block**, **Save as Clone** and **Delete Block**.

### Start from a copy

Most new blocks start as a copy of a GamelabJr block with the same kind of inputs. [Block config](reference/block-config.md#inputs) names a block to copy for each input.

1. In a second tab, open `/pools/GamelabJr/blocks` and click the block to copy.
2. Copy its **Config** text. Don't press anything on that page.
3. Paste it into your new block's **Config**.
4. Change `func` and `blockText`, and set `style` for what the block does ([styles](reference/block-config.md#styles)).
5. Write `func` in **Helper code**, or leave it empty if `func` is a lab command.
6. Check the **Block Preview**, the **Generated Code** and the message under **Config**.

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

`blockText` places each `{ARG}` slot in the sentence. `func` is the function the block calls. `args` sets each slot's kind of [input](reference/block-config.md#inputs). Other keys: `returnType` (for example `"Boolean"`) makes a value block, `inline` (default `true`), `style` sets the color, and `eventBlock` makes an [event block](reference/block-config.md#event-blocks). There is no `tooltip` key. The wiki's `color` key does nothing in Sprite Lab 2: use `style`.

Rules for **Helper code**:

- If it has any text, it must define `func`, or the form shows "Error: func '…' not found in helper code". To call a lab command as it is, set `func` to the command's name and leave Helper code empty, as GamelabJr blocks do. [Find the command a block runs](reference/console-recipes.md#find-the-command-a-block-runs).
- Write ES5 only (the lab's interpreter): `var` and `function`, no arrow functions, `let`, template strings or `Map`.
- The lab puts every block's helper code from every pool the level lists in front of the program, in block-name order, on every run. Names you define are shared by all of them, so start them with the pool name.
- An empty slot arrives as `undefined`. Turn it into `''` before using it.
- `console.log('…')` prints to the browser console, which helps when a block doesn't do what you expect.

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

## Test and debug

- **The preview runs as you edit.** In start mode the preview runs the **when run** code each time the blocks change. Timers and events don't fire there: press **Run scene** to test them.
- **A failing block shows no message.** The stage just stops changing. Press ++f12++ and open **Console**: it says `SpriteLab2 execution error (program halted):` and the reason, for example `avoid is not defined`.
- **Print from helper code.** `console.log('score is ' + score)` shows in the same console.

The message under **Config** catches most mistakes. While it shows an error, **Create Block** and **Save as Clone** are greyed out.

| Message | What to fix |
|---|---|
| Config and helper code appear valid. | Nothing. |
| Error: func '…' not found in helper code | Helper code has text but doesn't define `func`. Define it, or empty Helper code to call a lab command. |
| Error: Invalid name '…' for text field. Allowed names are: SPEECH, TEXT, TEXT1, TITLE. | A typed-in text box must use one of those names, so shared projects can be filtered ([Inputs](reference/block-config.md#inputs)). |
| Error: "sprite" is not a valid style for … Did you mean "sprite_blocks"? | Use a name from [styles](reference/block-config.md#styles). |
| Error: … is not a valid input type, choose one of […] | `customInput` must be one of the names it lists. |
| SyntaxError: … in JSON at position … | The JSON has a mistake, such as a comma before `}`. |
| Blockly is unable to render a block with the given configuration. | Often an input with `"field": true` and no `type`. Add `"type": "String"` or `"type": "Number"`. |

The JSON and text box name checks only run when you change the Config. A saved block can show "appear valid" when you open it, then fail the name check as soon as you edit it.

!!! warning "Valid isn't the same as working"
    The form doesn't run the block. A dropdown whose values aren't text passes the check but stops the program ([Dropdowns](reference/block-config.md#dropdowns)). Always run a new block in a test scene.
