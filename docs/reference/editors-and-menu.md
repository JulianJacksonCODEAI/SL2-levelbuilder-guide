# Editors and right-click menu <span class="status tested">Tested</span>

Which editor pages work in Sprite Lab 2, and what each right-click option does. Old Sprite Lab had more editors and options. The [Level Builder wiki page](https://github.com/code-dot-org/code-dot-org/wiki/%5BLevelbuilder%5D-Navigating-the-Blockly-Workspace-Editors) describes those.

## Editor pages

Only two `/edit_blocks/` pages open an editor. Each shows a yellow bar and a **Save** button.

| Page | Address | In Sprite Lab 2 |
|---|---|---|
| Start | `/levels/{level ID}/edit_blocks/start_sources` | Works. The bar says "You are editing start sources." See [Starter code and toolbox](../starter-code-and-toolbox.md). |
| Toolbox | `/levels/{level ID}/edit_blocks/toolbox_blocks` | Works. The bar says "You are editing toolbox blocks." |
| Exemplar | `/levels/{level ID}/edit_exemplar` | Opens an editor. The bar says "You are editing exemplar sources." <span class="status unverified">Not yet tested</span> |
| Start blocks | `/levels/{level ID}/edit_blocks/start_blocks` | No editor. Opens your own copy of the level. |
| Solution | `/levels/{level ID}/edit_blocks/solution_blocks` | No editor. Opens your own copy of the level. |
| Required | `/levels/{level ID}/edit_blocks/required_blocks` | No editor. Opens your own copy of the level. |
| Recommended | `/levels/{level ID}/edit_blocks/recommended_blocks` | No editor. Opens your own copy of the level. |
| Initialization | `/levels/{level ID}/edit_blocks/initialization_blocks` | No editor. Opens your own copy of the level. See [Limits](known-bugs.md#limits). |

"Your own copy" is the level as a student sees it. It has no yellow bar and no **Save** button. Blocks you add there stay in your copy and never reach the level.

!!! warning "Don't use the edit page's Edit Start Blocks link"
    The **Blockly Editors** section of the edit page has boxes and links for old Sprite Lab: **Edit Toolbox Blocks**, **Edit Start Blocks** and **Edit Solution Blocks**. The boxes are empty for a Sprite Lab 2 level. **Edit Start Blocks** opens `start_blocks`, which is only your own copy. Use the `start_sources` address instead.

### Required and recommended blocks

In old Sprite Lab, a student's program had to use the required blocks, and a hint suggested the recommended ones. Sprite Lab 2 never reads either list. Students get no check and no hint. Validation code never runs either (see [Limits](known-bugs.md#limits)), so Sprite Lab 2 can't check which blocks a student used.

To tell students which blocks to use, say so in the instructions or a [checklist](../checklists.md).

### Solution and exemplar

The old solution editor doesn't exist. Sprite Lab 2 has an exemplar page instead, at `/levels/{level ID}/edit_exemplar`. It opens the level with a **Save** button. <span class="status unverified">Not yet tested</span>: saving an exemplar, and how teachers see it. The edit page's **Example Solutions** box is for old Sprite Lab projects (see [Level types](level-types.md#example-solutions)).

## Right-click a block (start mode)

| Menu item | Shows on | What it does |
|---|---|---|
| **Copy**, **Delete Block**, **Duplicate** | Blocks students could delete | **Duplicate** copies the block and the blocks in its inputs. |
| **Disable Block** | Blocks in a script | See [Disable Block](#disable-block). |
| **Make Undeletable / Immovable / Uneditable to Users** | All blocks | Locks the block. See [Starter code and toolbox](../starter-code-and-toolbox.md) and [Lock a function](../lock-a-function.md). |
| **Disable Next Connection** | Function calls only | See [Disable Next Connection](#disable-next-connection). |
| **Highlight function definition** | Function calls | Finds the function. Students have it too. |
| **Make Shadow**, **Make All Blocks in Stack Shadow / Non-Shadow** | Input blocks and top blocks | <span class="status unverified">Not yet tested</span> |
| **Override block id** | All blocks | <span class="status unverified">Not yet tested</span> |

In toolbox mode the menu has only **Copy**, **Delete Block**, **Duplicate**, **Make Immovable to Users**, **Make Uneditable to Users** and **Override block id**.

### Disable Block

<span class="status tested">Tested</span> A disabled block doesn't run. **Every block under it in the same stack stops running too.** Students see the blocks a little faded. Their menu has only **Copy**, so they can't turn the block back on.

Students can't easily tell that the blocks are off. If students shouldn't run a block, leave it out of the starter code.

### Disable Next Connection

<span class="status tested">Tested</span> This option shows only on function calls. The call gets a flat bottom, so nothing can snap under it. When a student drops a block under the call, the block joins the stack above the call instead. Students can still move the call. Their menu has no option to undo it.

Use it when a function call must be the last block in its stack.

## Right-click an empty spot (start mode) <span class="status tested">Tested</span>

The menu has **Make ALL Blocks Undeletable**, **Make ALL Blocks Uneditable** and **Make ALL Blocks Unmovable**. Each one locks every block in the scene at once.

With **Make ALL Blocks Undeletable**, students had no **Delete** on any block. The other two weren't tested. It wasn't tested whether these save without another edit. To be safe, drag any block a little, wait about 5 seconds, then click **Save**, as for the single-block locks.

## Not in Sprite Lab 2

| Old option | In Sprite Lab 2 |
|---|---|
| **Make invisible to users** | Not in the menu. A block's saved JSON can still hide it, and a hidden function [stops the program](functions-and-behaviors.md#dont-hide-a-function). |
| **Lock to parent block** | Not in the menu. There's no way to set it. |
| **Set limit** | Not in the menu, in start or toolbox mode. You can't limit how many times students use a block. |

<details class="info" markdown>
<summary>How it was tested</summary>

- Tested 2026-12-03 in start mode and as a student: Run, then **Start Over** and Run again.
- Level 105336, in a new scene that was never saved to the level. The scene was built in start mode with the right-click menu, then loaded into the student view with **Start Over**.
- **Disable Block**: a function set the background green, then blue (disabled), then yellow. Start mode and the student view both ended green, before and after **Start Over**.
- **Disable Next Connection**: a block dropped under the call joined the stack above it, two times out of two.
- Required and recommended blocks: added to the level for one test run. **Run** showed no hint or message, and nothing appeared in the console.
- The lab's code: only `start_sources`, `toolbox_blocks` and the exemplar page are edit modes. Block limits are read only from old-style XML toolboxes.

</details>
