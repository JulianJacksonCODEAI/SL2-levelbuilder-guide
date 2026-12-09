# Reduced toolbox

A reduced toolbox gives students only the blocks a level needs. Build it after the lesson's levels and starter code are done, so you know which blocks each level uses. <span class="status tested">Tested</span> 2026-12-09

## The rules

1. **Only what the level needs.** List the blocks students need to drag out on this level. Check the level's steps and its finished example.
2. **Cumulative across the lesson.** A block a student had on an earlier level of the same lesson stays in every later level's toolbox. Never take a block away within a lesson. A new lesson can start fresh.
3. **No categories at first.** Show the blocks as one list.
4. **Categories only past a set number of blocks.** The default is **10**: a level with 10 blocks or fewer has no categories, and a level with 11 or more uses them. You can pick another number for your lesson. Once a level uses categories, every later level in the lesson does too.
5. **Default categories, default places.** Use the lab's own category names, in the lab's order, and put each block in the category where the default toolbox has it. A pool block goes in its own **Category** (for example, `AIDSC2Blocks_textContains` goes in Text). Leave out categories with no blocks.

## A toolbox with no categories

The level shows one list of blocks next to the workspace, with no category menu. The lab adds nothing to it. Toolbox mode opens it as loose blocks with no **Category** block.

```json title="toolbox_definition"
{
  "kind": "flyoutToolbox",
  "contents": [
    {"kind": "block", "type": "gamelab_spriteClicked"},
    {"kind": "block", "type": "AIDSC2Blocks_sayAiAnswer"},
    {"kind": "block", "type": "variables_get", "fields": {"VAR": {"name": "aiAnswer"}}}
  ]
}
```

To give students a variable that's already named, add `variables_get` or `variables_set` with a `VAR` name, as above.

## A toolbox with categories

Use the default categories in this order, and leave out the empty ones: Behaviors, Sprites, Events, World, Location, Game Design, AI, Math, Logic, Loops, Text, Colour, Variables, Functions. Which category each block belongs in is on [Blocks](reference/blocks.md), and in [data/blocks.json](data/blocks.json) (`defaultCategories`).

The lab adds blocks when students open the level. No edit page setting turns this off (tried 2026-12-09: Hide custom blocks, Level mode, Use default sprites, helper libraries):

| If the toolbox has a category named exactly… | The lab adds… |
|---|---|
| `Sprites` | **make platform player** and **make platform blocks** at the top of it, plus a **Platform** category (20 blocks) and a **Story** category (12 blocks) |
| `Game Design` | **go to scene** |
| (no categories) | Nothing |

### Stop the additions: add a space to the name

The lab only looks for the exact names `Sprites` and `Game Design`. Name the category `"Sprites "` or `"Game Design "`, with a space at the end, and the lab adds nothing: no platform blocks, no Platform or Story category, no **go to scene**. Students see the same name. <span class="status tested">Tested</span> 2026-12-09: saved, reloaded and checked in the level view.

```json title="Part of a toolbox_definition"
{"kind": "category", "name": "Sprites ", "contents": [{"kind": "block", "type": "gamelab_spriteSay"}]}
```

This is a workaround: it relies on how the lab's code matches names today, so a lab update could undo it. Check the level view after lab updates. If you'd rather not use it, an empty `Platform` and an empty `Story` category stop those two categories, but the two platform blocks and **go to scene** stay.

## Build and save it

Run this in start mode (`/levels/{level ID}/edit_blocks/start_sources`) for the level, with the **Code** tab open. It reads each block's default category from start mode's own toolbox, so it stays right when the lab changes.

1. Set up the helper:

    ```js title="Console"
    window.buildToolbox = async (blocks, {limit = 10, categories} = {}) => {
      const id = location.pathname.split('/')[2];
      const props = await (await fetch(`/levels/${id}/level_properties`)).json();
      const lp = props[id] || props;
      const poolCategory = Object.fromEntries((lp.sharedBlocks || []).map(b => [b.name, b.category]));
      const order = [], home = {};
      for (const item of Blockly.getMainWorkspace().getToolbox().getToolboxItems()) {
        const name = item.getName(); order.push(name);
        const c = item.getContents();
        if (Array.isArray(c)) c.forEach(b => { if (b.type && !home[b.type]) home[b.type] = name; });
      }
      home.variables_get = home.variables_set = 'Variables';
      const block = b => (typeof b === 'string' ? {kind: 'block', type: b} : {kind: 'block', ...b});
      const useCategories = categories ?? blocks.length > limit;
      if (!useCategories) return {kind: 'flyoutToolbox', contents: blocks.map(block)};
      const cats = {};
      for (const b of blocks) {
        const type = typeof b === 'string' ? b : b.type;
        const cat = home[type] || poolCategory[type];
        if (!cat) throw new Error('No default category for ' + type);
        (cats[cat] = cats[cat] || []).push(block(b));
      }
      const names = Object.keys(cats).sort((a, b) => order.indexOf(a) - order.indexOf(b));
      // A space after Sprites and Game Design stops the lab adding blocks.
      const shown = n => (n === 'Sprites' || n === 'Game Design' ? n + ' ' : n);
      const contents = names.map(n => ({kind: 'category', name: shown(n), contents: cats[n]}));
      return {kind: 'categoryToolbox', contents};
    };
    ```

2. Build the toolbox from the level's block list. With more than 10 blocks it uses categories. To use another limit, pass it, for example `{limit: 12}`. If an earlier level in the lesson already uses categories, pass `{categories: true}`. Check the result before saving.

    ```js title="Console"
    window.tb = await buildToolbox(['gamelab_spriteClicked', 'AIDSC2Blocks_sayAiAnswer',
      {type: 'variables_get', fields: {VAR: {name: 'aiAnswer'}}}]);
    tb
    ```

3. Save it to the level:

    ```js title="Console"
    {
      const id = location.pathname.split('/')[2];
      const token = document.querySelector('meta[name="csrf-token"]').content;
      const res = await fetch(`/levels/${id}/update_start_code`, {method: 'POST',
        headers: {'Content-Type': 'application/json', 'X-CSRF-Token': token},
        body: JSON.stringify({toolbox_definition: tb})});
      console.log(res.status);
    }
    ```

    `200` means it saved. Before you save, copy the level's old toolbox with [Read a level's settings](reference/console-recipes.md#read-a-levels-settings) in case you need it back.

4. Open the level view (`/levels/{level ID}`), not start mode, and check the toolbox. Start mode always shows the full default toolbox.

Do the levels in lesson order, adding each level's new blocks to the list from the level before.

<details class="info" markdown>
<summary>How it was tested</summary>

- 2026-12-09, on a test level. A toolbox with no categories was saved by script, the level was reloaded, and the student view showed only those blocks; then the old toolbox was saved back. Toolbox mode showed the saved blocks as loose blocks.
- Toolboxes with categories were tried in memory with [Try settings without saving](reference/console-recipes.md#try-settings-without-saving): with and without Sprites, with empty Platform and Story categories, with Game Design, and with the edit page settings listed above.
- A toolbox with a `"Sprites "` category was saved, reloaded and checked in the level view, then the old toolbox was saved back. `"Game Design "` was tried in memory.
- The additions come from `applyToolboxAdditions` in the lab's code.

</details>
