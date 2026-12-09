# Create new blocks <span class="status tested">Tested</span>

Any levelbuilder can make a new Sprite Lab 2 block as a block in a Level Builder **block pool**, then put it in any level's toolbox. This page covers the whole path for any block:

1. [Make the block](#1-make-the-block) in a pool.
2. [Try it in a level](#2-try-it-in-a-level) with starter code.
3. [Add it to a toolbox](#3-add-it-to-a-toolbox): the normal way, and the workaround a new pool block needs.
4. [Check the student view](#4-check-the-student-view).

Watch all four parts step by step, including the toolbox workaround (2:52, with captions). Pause it at any step.

<video controls preload="metadata" poster="../videos/create-new-blocks-poster.jpg" style="width: 100%; max-width: 960px;">
  <source src="../videos/create-new-blocks.mp4" type="video/mp4">
  <track kind="captions" src="../videos/create-new-blocks.vtt" srclang="en" label="English">
  Your browser can't play this video. <a href="../videos/create-new-blocks.mp4">Download it</a>.
</video>

The [Prompt blocks](prompt-blocks/index.md) were made this way. Every config key and input kind is in [Block config](reference/block-config.md), and [Test and debug](#test-and-debug) explains the form's messages.

Background on the Code.org wiki: [Sprite Lab Block Pools Overview](https://github.com/code-dot-org/code-dot-org/wiki/Sprite-Lab-Block-Pools-Overview) (pools and the block form) and [Navigating the Blockly Workspace Editors](https://github.com/code-dot-org/code-dot-org/wiki/%5BLevelbuilder%5D-Navigating-the-Blockly-Workspace-Editors) (start and toolbox editors). Both were written for the older Sprite Lab, so this page notes where Sprite Lab 2 differs.

## Where blocks come from

Sprite Lab 2 gets blocks from two places:

| Source | Who can add one | In the toolbox? |
|---|---|---|
| Lab-owned blocks (names start `spritelab2_`), written in the lab's code | Engineers only | Yes |
| **Block pools** (names like `gamelab_…`), edited in Level Builder | Levelbuilders | In a level's own toolbox, yes. In the default toolbox and the editors' flyouts, only the 25 on the lab's allowlist. |

The allowlist is `SUPPORTED_SHARED_BLOCK_TYPES` in the lab's code (`apps/src/p5lab/spritelab/lab2/blockly/toolbox/supportedSharedBlocks.ts`). It decides what the default toolbox and the start mode and toolbox mode flyouts offer. A level's own toolbox keeps every block the level loads, so a new pool block reaches students once it's added there ([step 3](#3-add-it-to-a-toolbox)).

<details class="info" markdown>
<summary>What was tested</summary>

- A level's pool blocks are all **loaded**, including ones not on the allowlist (checked: `gamelab_changePropBy`, `gamelab_bounceOff`, `gamelab_setPromptWith2Choices`).
- A non-allowlisted pool block **runs** when it is in the code (2026-11-25).
- A **new pool** with new blocks loads in a level that lists it, runs, and survives a save and reload of the starter code (2026-12-01).
- New pool blocks placed in a level's **own toolbox** show in the student view, in the categories and order they were placed (2026-12-01).
- Helper code runs before the program on every run, so a block can keep state for one run. It can also wrap a lab command, for example `set system prompt` or `ask AI` (2026-12-01).
- Every input kind on [Block config](reference/block-config.md), an event block, a block with blocks inside, `style` vs `color`, and a block with empty Helper code that calls a lab command (`showTitle`) were loaded into start mode and run. The form's messages were checked on an unsaved New Block page (2026-12-02).
- A block added to a pool later loads in every level that already lists the pool, with no change to those levels. Saving a level's toolbox directly (Workaround B in [step 3](#3-add-it-to-a-toolbox)) put it in the student toolbox (2026-12-02).

</details>

## 1. Make the block

1. Open the pool: `/pools/{pool}/blocks`. All pools are listed at `/pools`.
    - **New pool:** open `/pools/{new name}/blocks/new` and save a block; the pool exists from then on. A new pool shows on `/pools` only after it has a block, so bookmark its page.
2. Click **Create a New Block**. It opens `/pools/{pool}/blocks/new` with the pool already chosen.
3. Fill in the form (table below). Most blocks start as a copy of an existing one: see [Start from a copy](#start-from-a-copy).
4. Check three things before saving: the **Block Preview** looks right, the **Generated Code** calls your function (for example `myBlock();`), and the message under **Config** says "Config and helper code appear valid."

    ![New Block form filled in for a block with no slots: Block Preview shows the block, Generated Code shows clearMemory();, and the form says Config and helper code appear valid](images/levelbuilder/new-block-form.png){ .screenshot }

5. Click **Create Block**. The page says "Block saved" and opens the block's edit page (`/pools/{pool}/blocks/{name}/edit`), which has **Update Block**, **Save as Clone** and **Delete Block**. The pool's block list now shows the new block, in name order.

    ![A pool's block list, with each block's name and picture](images/levelbuilder/pool-block-list.png){ .screenshot }

| Field | What goes in it |
|---|---|
| Pool name | The pool. Sprite Lab levels use **GamelabJr** (see the level's **Block Pools** setting); use a pool of your own for new blocks (see the warning below). |
| Category | A label for the pool's block list. Sprite Lab 2 doesn't use it to place a new block: you add the block to the level's own toolbox ([step 3](#3-add-it-to-a-toolbox)). Use the category you'll put it in, for example `AI`. (In the older Sprite Lab it also placed the block in toolbox mode, which is why the wiki suggests `Experimental`.) |
| Name | Filled in for you as `{pool}_{func}` when you type the config, for example `MyPool_myBlock` (GamelabJr uses `gamelab_`). This is the block type. |
| Config | JSON describing the block (examples below). Every key is in [Block config](reference/block-config.md). |
| Helper code | JavaScript that defines the function the block calls. Leave it empty to call a lab command as it is. |

### Start from a copy

Most new blocks start as a copy of a GamelabJr block with the same kind of inputs. [Block config](reference/block-config.md#inputs) names a block to copy for each input.

1. In a second tab, open `/pools/GamelabJr/blocks` and click the block to copy.
2. Copy its **Config** text. Don't press anything on that page.
3. Paste it into your new block's **Config**.
4. Change `func` and `blockText`, and set `style` for what the block does ([styles](reference/block-config.md#styles)).
5. Write `func` in **Helper code**, or leave it empty if `func` is a lab command.
6. Check the **Block Preview**, the **Generated Code** and the message under **Config**.

### Config

`blockText` places each `{ARG}` slot in the sentence. `func` is the function the block calls. `args` sets each slot's kind of [input](reference/block-config.md#inputs). Other keys: `returnType` (for example `"Boolean"`) makes a value block, `inline` (default `true`), `style` sets the color, and `eventBlock` makes an [event block](reference/block-config.md#event-blocks). There is no `tooltip` key. The wiki's `color` key does nothing in Sprite Lab 2: use `style`.

#### Block with slots

From the existing `gamelab_spriteSayTime` block:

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

#### Block with no slots

A stack block with only words, like `clear memory`:

![clear memory block](images/blocks/clear-memory-light.png#only-light){ .block loading=lazy }
![clear memory block](images/blocks/clear-memory-dark.png#only-dark){ .block loading=lazy }

```json title="Config"
{
  "func": "clearMemory",
  "blockText": "clear memory",
  "args": [],
  "style": "default"
}
```

#### Value block

A true or false block that fits in an `if`, like `[text] contains [ ]`:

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

### Helper code

- If it has any text, it must define `func`, or the form shows "Error: func '…' not found in helper code". To call a lab command as it is, set `func` to the command's name and leave Helper code empty, as GamelabJr blocks do. [Find the command a block runs](reference/console-recipes.md#find-the-command-a-block-runs).
- Write ES5 only (the lab's interpreter): `var` and `function`, no arrow functions, `let`, template strings or `Map`.
- The lab puts every block's helper code from every pool the level lists in front of the program, in block-name order, on every run. Names you define are shared by all of them, so start them with the pool name.
- Blocks in one pool can share code: define it in one block's helper code and use it from the others. Every block in a pool loads in every level that lists the pool, so the shared code is always there. Load order doesn't matter as long as the shared code is only used when the program runs.
- An empty slot arrives as `undefined`. Turn it into `''` before using it.
- `console.log('…')` prints to the browser console, which helps when a block doesn't do what you expect.

!!! warning "Pools are shared"
    A block pool is shared by every level that uses it, across all courses, so a new block in **GamelabJr** shows up for everyone who edits Sprite Lab levels. Make a pool of your own for a unit's blocks, and agree on its name with the Student Learning team. Never edit or delete an existing pool block.

## 2. Try it in a level

1. On the level's edit page, add your pool to **Block Pools** (keep GamelabJr), and save the level.
2. Open start mode (`/levels/{level ID}/edit_blocks/start_sources`). To check the block loaded, run this in the console; it should say `true`:

    ```js title="Console"
    !!Blockly.Blocks['MyPool_myBlock']
    ```

3. The flyout doesn't list a new pool block. If the level's toolbox already has the block, run [Show the level's own toolbox in start mode](reference/console-recipes.md#show-the-levels-own-toolbox-in-start-mode) and drag it out. Otherwise add it with the console:

    ```js title="Console"
    Blockly.serialization.blocks.append({type: 'MyPool_myBlock', x: 300, y: 40},
      Blockly.getMainWorkspace())
    ```

4. Snap it into **when run**, press **Run scene**, and check it works ([Test and debug](#test-and-debug) helps if it doesn't). Wait a few seconds after a change made with the console, then **Save**. Reload to check it came back.

    ![Start mode with a test scene: the new clear memory block is in the when run stack and in an event stack, next to Run scene](images/levelbuilder/start-mode-test-scene.png){ .screenshot }

!!! tip "Test in its own scene"
    Make a scene just for the test (scene menu, **New scene…**) so the level's other scenes stay as they are. Scenes need Level mode set to None.

## 3. Add it to a toolbox

A level with no toolbox of its own shows students **no toolbox at all**, so build one first (see [Starter code and toolbox](starter-code-and-toolbox.md#toolbox)). Then add the block the normal way if you can, or with a workaround.

### The normal way: toolbox mode

This is how the wiki describes it, and it works for lab blocks and the allowlisted pool blocks:

1. Open toolbox mode: `/levels/{level ID}/edit_blocks/toolbox_blocks`. The page says "You are editing toolbox blocks."
2. Find the **Category** block for the category you want, for example `AI`.
3. Drag the block from the flyout and place it under that category, where students should see it. The editor saves blocks top to bottom, so leave room and keep the column in order.
4. Click **Save**.

![Toolbox mode: a Category block named AI, with the AI blocks under it in one column](images/levelbuilder/toolbox-mode-column.png){ .screenshot }

A **new pool block is not in toolbox mode's flyout** <span class="status tested">Tested</span>. The flyout is the lab's complete toolbox filtered by the allowlist, so it leaves out pool blocks that aren't on it. In the picture below, the AI flyout offers only the lab's three AI blocks. Use one of the workarounds below. Once the block is in the level's toolbox, toolbox mode shows it in the column (as above) and keeps it when you save.

![Toolbox mode's AI flyout, with only ask AI, ask AI with answer choices and set system prompt](images/levelbuilder/toolbox-mode-flyout.png){ .screenshot }

<details class="tip" markdown>
<summary>Workaround A: place it with the console in toolbox mode</summary>

Use this when you want to see the toolbox column as you change it.

1. Open toolbox mode and the console.
2. Change `spritelab2_setSystemPrompt` to the block the new one should follow, and `MyPool_myBlock` to your block. The script adds it under that block and moves everything below it down.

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

3. Wait a few seconds, then click **Save**.

!!! warning "Watch the order"
    Blocks with slots can push their neighbors apart in the column, and the editor saves top to bottom, so a block can land above the one it should follow. Check the order in the student view after every change.

</details>

<details class="tip" markdown>
<summary>Workaround B: save the toolbox directly</summary>

<span class="status tested">Tested</span> Use this for any level, without opening toolbox mode. The toolbox editor's **Save** sends the level's toolbox as JSON (`kind`, `contents`, one entry per category). This script reads the level's saved toolbox, adds one block entry, and saves it the same way.

1. Open any Level Builder page while signed in, for example the level's edit page, and open the console.
2. Set the four values at the top and run it. `AFTER` is the block the new one should follow; leave it `''` to add the block at the end of the category.

    ```js title="Console"
    const LEVEL = 'YOUR_LEVEL_ID';
    const CATEGORY = 'AI';                      // the category name students see
    const AFTER = 'spritelab2_setSystemPrompt'; // '' = end of the category
    const NEW_BLOCK = {kind: 'block', type: 'MyPool_myBlock'};

    const token = document.querySelector('meta[name="csrf-token"]').content;
    const props = await fetch(`/levels/${LEVEL}/level_properties`).then(r => r.json());
    const tb = props[LEVEL].toolboxDefinition;
    if (!tb) throw new Error('No toolbox of its own yet: build one in toolbox mode first.');
    const cat = tb.contents.find(c => c.name === CATEGORY);
    if (!cat) throw new Error('No category named ' + CATEGORY);
    if (cat.contents.some(b => b.type === NEW_BLOCK.type)) throw new Error('Already in ' + CATEGORY);
    const i = AFTER ? cat.contents.findIndex(b => b.type === AFTER) : cat.contents.length - 1;
    if (AFTER && i < 0) throw new Error(AFTER + ' is not in ' + CATEGORY);
    cat.contents.splice(i + 1, 0, {...NEW_BLOCK, id: NEW_BLOCK.type + '_' + Date.now(), enabled: true});
    const res = await fetch(`/levels/${LEVEL}/update_start_code`, {
      method: 'POST', credentials: 'same-origin',
      headers: {'X-CSRF-Token': token, 'Content-Type': 'application/json',
        'Accept': 'application/json', 'X-Requested-With': 'XMLHttpRequest'},
      body: JSON.stringify({toolbox_definition: tb})});
    console.log(res.status, cat.contents.map(b => b.type).join(', '));
    ```

3. It should print `200` and the category's blocks in their new order.

**Default slot values.** To have a slot filled in when students drag the block out, add `inputs` to `NEW_BLOCK`. Copy the shape from a block already in the toolbox (`props[LEVEL].toolboxDefinition`). For example, a number slot set to 6:

```js
const NEW_BLOCK = {kind: 'block', type: 'MyPool_myBlock',
  inputs: {COUNT: {shadow: {type: 'math_number', fields: {NUM: 6}}}}};
```

**To take a block out,** run the same script with `cat.contents = cat.contents.filter(b => b.type !== NEW_BLOCK.type)` in place of the `splice` line (and drop the "Already in" check).

**Same request, other uses.** `update_start_code` also saves starter code (`{start_sources: …}`). Send the level's whole `startSources` from `level_properties`, changed, never part of it.

</details>

## 4. Check the student view

1. Open the level (`/levels/{level ID}`) and open the category. Check the block is there, in the right order, and that wide blocks fit once dragged out (the flyout is a fixed width, so long blocks are cut off there).

    ![Student view: the AI category's flyout with clear memory right under turn on memory](images/levelbuilder/student-toolbox-new-block.png){ .screenshot }

2. If the level shows your old project instead of the new starter code, see [Why you need Start Over](starter-code-and-toolbox.md#starter-code). **Start Over** deletes your own saved copy of the level, blocks and images, and can't be undone, so test new starter code in start mode instead when you want to keep it.

To list a category's blocks from the console in the student view:

```js title="Console"
const tb = Blockly.getMainWorkspace().getToolbox();
tb.setSelectedItem(tb.getToolboxItems().find(i => i.getName && i.getName() === 'AI'));
tb.getFlyout().getWorkspace().getTopBlocks(true).map(b => b.type)
```

!!! tip "Pictures of a new block"
    A block that isn't attached to anything draws faded in the editor. To take a clean picture, enable it first: `block.getDisabledReasons().forEach(r => block.setDisabledReason(false, r))`.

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
