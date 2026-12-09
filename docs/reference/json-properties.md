# JSON properties

The **Additional properties (JSON)** box on the edit page holds the Sprite Lab 2 settings that don't have their own field yet. It lists 16 keys. A new level has `hide_custom_blocks: true`, and every other key starts as `null`.

!!! info "How saving works"
    - Each key you paste replaces that whole value. To change part of a value, copy the whole value, edit it and paste it back.
    - `null`, an empty value or `false` removes the key.
    - **Save additional properties** saves the box on its own.

Keys marked <span class="status tested">Tested</span> were tried on a test level. Every other key is <span class="status unverified">Not yet tested</span>: its meaning comes from the lab's code, so try it on your own test level first. Several of them (`block_catalog`, `lock_earlier_blocks`, `add_blocks`, `world_start_pattern`) were made for lessons where each level builds on the one before. To link to a key, add `#` and the key to this page's address, for example `json-properties/#block_catalog`.

## Checklist

<div class="key-table" markdown>

| Key | What it does |
|---|---|
| <code id="objectives">objectives</code> | The student checklist. See [Checklists](../checklists.md). <span class="status tested">Tested</span> |

</div>

## Toolbox and catalog

<div class="key-table" markdown>

| Key | What it does |
|---|---|
| <code id="block_catalog">block_catalog</code> | Blocks that no earlier level required start outside the toolbox; students add them from a catalog. |
| <code id="blocks_always_in_toolbox">blocks_always_in_toolbox</code> | Block types that stay in the toolbox when the catalog is on. |
| <code id="lock_earlier_blocks">lock_earlier_blocks</code> | Blocks built on earlier levels can't be deleted (they can still be moved). |
| <code id="hide_custom_blocks">hide_custom_blocks</code> | `true` on a new level. Its effect isn't confirmed. |

</div>

## Scenes and world

<div class="key-table" markdown>

| Key | What it does |
|---|---|
| <code id="pinned_scene">pinned_scene</code> | `{"id": "scene-2", "name": "Ending"}`. Opens the level on that scene, locks the scene menu and shows **Run** instead of **Run scene**. It must be an object: a plain id such as `"scene-2"` does nothing. If the project has no scene with that id, the level makes one with that name. <span class="status tested">Tested</span> |
| <code id="extra_scene">extra_scene</code> | `{id, name, source?, worldStartPattern?, worldStartRoles?, editable?}` |
| <code id="add_blocks">add_blocks</code> | Blocks placed in the pinned scene when the student arrives. |
| <code id="world_start_pattern">world_start_pattern</code> | One string per grid row. `B` is the newest block image; `S` is the `image_role_defaults` sprite. |
| <code id="world_start_roles">world_start_roles</code> | `{character: role}` for the pattern. |
| <code id="world_keeps_roles">world_keeps_roles</code> | Roles the world keeps. |

</div>

## Images

<div class="key-table" markdown>

| Key | What it does |
|---|---|
| <code id="image_role_defaults">image_role_defaults</code> | Which image role each block dropdown starts on. |
| <code id="starter_images">starter_images</code> | `[{name, imageType, role?, src, frameSize: {x, y}, pixelGridSize?}]`. Adds the pictures to the student's project the first time they open the level, if the project has no picture with that name. They stay in the project, so later levels see them. `src` is a picture uploaded in start mode (see [Images tab](../image-generator.md)). <span class="status tested">Tested</span> |

</div>

Example `image_role_defaults` value:

```json
{"sprite": "hero", "gamelab_checkTouching": ["hero", "treasure"]}
```

## Other

<div class="key-table" markdown>

| Key | What it does |
|---|---|
| <code id="freeplay_intro">freeplay_intro</code> | `true` opens a "Free play unlocked!" pop-up the first time a student arrives. Its text ("Find new blocks with Discover blocks", "select I'm finished") is written for the end of a tutorial, so check it fits your level. <span class="status tested">Tested</span> 2026-12-09 |
| <code id="callouts">callouts</code> | Arrows that point at a tab, the scene menu or **Finish** while conditions hold. See [Callouts](level-types.md#callouts). <span class="status tested">Tested</span> |
| <code id="no_project">no_project</code> | Not confirmed. |

</div>

The meanings come from the lab's code: `apps/src/p5lab/spritelab/lab2/types.ts` in the [code-dot-org repository](https://github.com/code-dot-org/code-dot-org).
