# Console recipes <span class="status tested">Tested</span>

These snippets change the starter code through the browser's developer console. Sprite Lab 2 runs on [Google's Blockly](https://docs.blockly.com/guides/configure/serialization/).

## Before you run one

1. Open start mode: `/levels/{level ID}/edit_blocks/start_sources`.
2. Click the **Code** tab.
3. Press ++f12++ and open **Console**.

## After you run one

1. Click **Save** at the top of the page.
2. Reload the page.
3. Open the level and click **Start Over** to check the result.

## List the blocks in the workspace

```js title="Console"
Blockly.getMainWorkspace().getTopBlocks().map(b =>
  b.type + (b.getFieldValue('NAME') ? ': ' + b.getFieldValue('NAME') : ''))
```

## Find the command a block runs

Old Sprite Lab had **Show Code**; Sprite Lab 2 doesn't. To see the code a block makes, click the block once (don't drag it), then run:

```js title="Console"
Blockly.getGenerator().blockToCode(Blockly.getSelected(), true)
```

For **make new [ ] sprite at [ ]** it prints `makeNewSpriteAnon("Sprite 1", (null));`. The name before `(` is the lab command, which a pool block can call from its helper code or use as its `func` ([Create new blocks](../create-new-blocks.md)). Nothing changes, so you don't need to save.

## Lock and collapse a function

Change `count_question` to your function's name.

```js title="Console"
{
  const ws = Blockly.getMainWorkspace();
  const d = ws.getTopBlocks().find(b =>
    b.type === 'procedures_defnoreturn' && b.getFieldValue('NAME') === 'count_question');
  const st = d.saveExtraState(true);
  d.loadExtraState({...st, invisible: false,
    initialEditConfig: false, initialDeleteConfig: false, initialMoveConfig: false});
  d.setEditable(false); d.setDeletable(false); d.setMovable(false);
  d.setCollapsed(true);
  console.log('locked: ' + d.getFieldValue('NAME'));
}
```

After Save, a reload and Start Over, the function stays collapsed and locked. The three `initial...Config` settings are what make the lock save. Step-by-step instructions, including why you must nudge a block before saving: [Lock a function](../lock-a-function.md).

![collapsed, locked function](../images/blocks/function-locked-light.png#only-light){ .block loading=lazy }
![collapsed, locked function](../images/blocks/function-locked-dark.png#only-dark){ .block loading=lazy }

## Check a block's lock state

```js title="Console"
Blockly.getMainWorkspace().getTopBlocks().map(b => ({type: b.type,
  name: b.getFieldValue('NAME'), collapsed: b.isCollapsed(),
  deletable: b.isDeletable(), movable: b.isMovable(), editable: b.isEditable()}))
```

## Add an empty function

```js title="Console"
Blockly.serialization.blocks.append(
  {type: 'procedures_defnoreturn', x: 300, y: 40, fields: {NAME: 'my_setup'}},
  Blockly.getMainWorkspace())
```

## List scene ids

A [callout](level-types.md#callouts) that points at a scene needs the scene's id. Open the level or start mode, then run:

```js title="Console"
[...document.querySelectorAll('[id^="scene-option-"]')].map(e =>
  e.id.replace('scene-option-', '') + '  ' + e.textContent.trim())
```

The first scene's id is usually `scene-1`. Nothing changes, so you don't need to save. <span class="status tested">Tested</span> 2026-12-03

## Copy a scene into start mode

Use this to turn a scene you built in your own copy of a level into starter code. <span class="status tested">Tested</span> 2026-12-03, without the final **Save**.

1. Open your own copy of the level (`/levels/{level ID}`) and open the scene. Run:

    ```js title="Console"
    sessionStorage.setItem('copiedScene', JSON.stringify(
      Blockly.serialization.workspaces.save(Blockly.getMainWorkspace())))
    ```

2. In the same browser tab, open start mode for the level that gets the scene. Open the scene to replace, or add one from the scene menu with **New scene…**.
3. Run:

    ```js title="Console"
    Blockly.serialization.workspaces.load(
      JSON.parse(sessionStorage.getItem('copiedScene')), Blockly.getMainWorkspace())
    ```

4. Click **Run scene** to check it, then **Save**.

Loading replaces every block in the open scene. Only blocks are copied, not images.

## Limit a dropdown's options in one level

Use this to give beginners fewer choices, for example two behaviors instead of four. Only this level changes, not the block. <span class="status tested">Tested</span> 2026-12-03, without the final **Save**.

1. Open toolbox mode: `/levels/{level ID}/edit_blocks/toolbox_blocks`, then the **Code** tab and the console.
2. Click the block once (don't drag it), then list its dropdowns and their values:

    ```js title="Console"
    Blockly.getSelected().inputList.flatMap(i => i.fieldRow)
      .filter(f => f.getOptions)
      .map(f => f.name + ': ' + f.getOptions(false).map(o => o[1]).join(', '))
    ```

    For **sprite begins** it prints `BEHAVIOR: patrollingOnBlocks, wanderingOnBlocks, followingPlayerOnBlocks, floating`.

3. Change `BEHAVIOR` to the dropdown's name and `keep` to the values to offer, copied exactly. The first one is the starting choice.

    ```js title="Console"
    {
      const f = Blockly.getSelected().getField('BEHAVIOR');
      const keep = ['patrollingOnBlocks', 'floating'];
      const x = Blockly.utils.xml.createElement('field');
      x.setAttribute('name', f.name);
      x.setAttribute('config', keep.join(','));
      x.textContent = keep[0];
      f.loadState(Blockly.utils.xml.domToText(x));
    }
    ```

4. Drag any block a little, wait about 5 seconds, then click **Save**.

Students see only those options, with their usual words ("patrolling left and right", "floating"), in the toolbox and on blocks they drag out. The limit stays when their project saves. The same steps should work in start mode, for a block in the starter code. <span class="status unverified">Not yet tested</span>

!!! note "How it works"
    Old Sprite Lab did this with a `config` attribute in the block XML. Sprite Lab 2 saves each dropdown's value as a small piece of XML, and still reads `config` from it.

## Show the level's own toolbox in start mode

Start mode's toolbox leaves out pool blocks (see [Pool blocks are missing from start mode](../starter-code-and-toolbox.md#pool-blocks-are-missing-from-start-mode)). This swaps in the toolbox the level gives students, so you can drag its pool blocks into the starter code. It changes only the open tab, stays when you change scenes, and a reload puts the default toolbox back. <span class="status tested">Tested</span> 2026-12-09

Open start mode (`/levels/{level ID}/edit_blocks/start_sources`), click the **Code** tab, then run:

```js title="Console"
{
  const id = location.pathname.split('/')[2];
  const props = await (await fetch(`/levels/${id}/level_properties`)).json();
  Blockly.getMainWorkspace().updateToolbox((props[id] || props).toolboxDefinition);
}
```

If the level's toolbox has no **Functions** category, start mode won't have one either until you reload. Build functions first, or reload when you need them.

## Try settings without saving

Use this to try a checklist, callout or level mode before you save it. It changes the level only in your open tab. A reload puts everything back. <span class="status tested">Tested</span> 2026-12-09

1. Open the level (`/levels/{level ID}`), not the edit page. Open the console.
2. Run this once to set up the helper:

    ```js title="Console"
    {
      const el = [...document.querySelectorAll('*')].find(e =>
        Object.keys(e).some(k => k.startsWith('__reactFiber')));
      let f = el[Object.keys(el).find(k => k.startsWith('__reactFiber'))];
      while (f && !f.memoizedProps?.store?.getState) f = f.return;
      window.store = f.memoizedProps.store;
      window.trySettings = extra => {
        const lab = store.getState().lab;
        store.dispatch({type: 'lab/onLevelChange', payload: {channel: lab.channel,
          levelProperties: {...lab.levelProperties, ...extra},
          initialSources: lab.initialSources}});
      };
    }
    ```

3. Pass the settings in the lab's own spelling: `objectives`, `callouts`, `levelMode`, `pinnedScene`, `starterImages`, `freeplayIntro`. (The edit page spells them `objectives`, `callouts`, `level_mode`, `pinned_scene` and so on.)

    ```js title="Console"
    trySettings({
      objectives: {items: [{text: 'Press **Run**.', check: {kind: 'play'}}]},
      callouts: [{target: 'code-tab', when: {notDone: [0]}}],
      levelMode: {kind: 'code', extraTabs: ['Images'], startTab: 'Images'}
    })
    ```

The level reloads on Scene 1, and unsaved scenes are lost. When it works, put the setting in the edit page and save it there.

## Read a level's settings

Prints everything the lab gets for a level, including the start code and toolbox. Nothing changes. <span class="status tested">Tested</span>

```js title="Console"
await (await fetch('/levels/{level ID}/level_properties')).json()
```

## Save starter code or a toolbox by script

Use this when the toolbox editor can't add a block, such as a [pool block](../create-new-blocks.md), or to copy a toolbox from one level to another. Run it on the level's edit page, which has the security token the request needs. <span class="status tested">Tested</span>

```js title="Console"
{
  const id = {level ID};
  const lp = await (await fetch(`/levels/${id}/level_properties`)).json();
  const token = document.querySelector('meta[name="csrf-token"]').content;
  const res = await fetch(`/levels/${id}/update_start_code`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'X-CSRF-Token': token},
    body: JSON.stringify({toolbox_definition: lp.toolboxDefinition})
  });
  console.log(res.status);
}
```

Change the body to `{start_sources: ...}` to save starter code. Read the other level's value first, change it, then send it. Open the level and click **Start Over** to check.

## Copy a toolbox from another level

A cloned level keeps its toolbox (level view → **Extra links** → **Clone**), so cloning one template level per lesson is the easiest way to give every level the same blocks. To copy only the toolbox, read `toolboxDefinition` from the first level with [Read a level's settings](#read-a-levels-settings) and save it on the second with [Save starter code or a toolbox by script](#save-starter-code-or-a-toolbox-by-script). Check the toolbox in the level view, not start mode: start mode shows every block. <span class="status tested">Tested</span>

## Click a sprite in a test

A scripted `.click()` doesn't fire **when sprite clicked**, and a scripted click on **Run** doesn't run the code. Click **Run** by hand, then press and release on the game like a real mouse. Game coordinates go from 0 to 400. <span class="status tested">Tested</span> 2026-12-08

```js title="Console"
async function clickGame(x, y) {
  const c = document.querySelector('canvas#defaultCanvas0');
  const r = c.getBoundingClientRect(), k = r.width / 400;
  const opts = {bubbles: true, clientX: r.left + x * k, clientY: r.top + y * k};
  c.dispatchEvent(new MouseEvent('mousemove', opts));
  c.dispatchEvent(new MouseEvent('mousedown', opts));
  await new Promise(done => setTimeout(done, 150));
  c.dispatchEvent(new MouseEvent('mouseup', opts));
}
await clickGame(200, 200)
```

## Read what sprites say

Speech bubbles are also written as text for screen readers. This prints the latest ones. It can lag one bubble behind. <span class="status tested">Tested</span> 2026-12-08

```js title="Console"
[...document.querySelectorAll('[aria-live=polite]')].map(e => e.innerText)
```

If the browser tab is hidden, the game stops drawing. Step it one frame with `window.__mostRecentGameLabInstance.p5Wrapper.p5.redraw()`.

## Type in a code box on the edit page

The **New Block** form and **Teacher Only Markdown** use code boxes that ignore pasted text from a script. Set the text through the box's editor. <span class="status tested">Tested</span>

```js title="Console"
{
  const view = document.querySelector('.cm-content').cmView.view;
  view.dispatch({changes: {from: 0, to: view.state.doc.length, insert: 'new text'}});
}
```

If the page has more than one code box, pick the right `.cm-content` first.

## Blockly basics

Blocks save as JSON (XML is the older format). `Blockly.serialization.blocks.save(block)` returns a block's JSON, and `Blockly.serialization.blocks.append(json, workspace)` adds one. Saved attributes include `x`, `y`, `collapsed`, `disabled` and `data`.
