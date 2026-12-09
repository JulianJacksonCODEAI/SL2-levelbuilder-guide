# Starter code and toolbox <span class="status tested">Tested</span>

## Starter code

1. Open `/levels/{level ID}/edit_blocks/start_sources`. Don't use the edit page's **Edit Start Blocks** link: in Sprite Lab 2 it opens only your own copy of the level. See [Editors and right-click menu](reference/editors-and-menu.md).
2. Click the **Code** tab. The page says "You are editing start sources."

    ![Start mode: the yellow bar says You are editing start sources, with the toolbox, workspace and preview](images/levelbuilder/start-mode.png){ .screenshot }

3. Build the starter code. A new level starts with only `when run`, which students can't delete or move.

    ![when run block](images/blocks/when-run-light.png#only-light){ .block loading=lazy }
    ![when run block](images/blocks/when-run-dark.png#only-dark){ .block loading=lazy }

    Blocks stay where you put them: students see each stack in the same spot. To spread out event blocks, drag them apart.

4. Click **Save** at the top of the page. The status changes from "Not saved" to "Saved".
5. Open the level and click **Start Over** to see your change.

!!! warning "Why you need Start Over"
    Once you have opened a level, Sprite Lab 2 loads your saved project instead of the new starter code. Students who already opened the level see their saved project too.

!!! note "Pool blocks are missing from start mode"
    Start mode shows the lab's default toolbox, not the level's, and leaves out pool blocks, even on a cloned level. Students still get them. To drag them into the starter code, see [Start mode](start-mode.md#use-the-levels-own-toolbox-in-start-mode).

### Locking blocks <span class="status tested">Tested</span>

Right-click a block and choose **Make Undeletable to Users**, **Make Immovable to Users** or **Make Uneditable to Users**. The change only saves after another edit: drag any block a little, wait about 5 seconds, then click **Save**.

To lock every block in the scene at once, right-click an empty spot and choose **Make ALL Blocks Undeletable**, **Uneditable** or **Unmovable**. Tested 2026-12-03 with Undeletable.

Locking a function this way doesn't protect the blocks inside it; students can still drag them out. To lock a function so nothing inside can change, collapse it too. See [Lock a function](lock-a-function.md).

Other right-click options, such as **Disable Next Connection**, are on [Editors and right-click menu](reference/editors-and-menu.md).

## Toolbox

1. Open `/levels/{level ID}/edit_blocks/toolbox_blocks`. The page says "You are editing toolbox blocks."
2. Open the **Categories** category and drag out a **Category** block. Type the category name, for example `Events`.

    ![Category block named Events](images/blocks/toolbox-category-light.png#only-light){ .block loading=lazy }
    ![Category block named Events](images/blocks/toolbox-category-dark.png#only-dark){ .block loading=lazy }

3. Place blocks from the other categories under it. Those blocks appear in that category for students.
4. For Variables or Functions, drag an **Auto-populated Category** block and choose Variables or Functions. It has no Behaviors option; put the behavior blocks in a plain **Category** block.

    ![Auto-populated Category block set to Variables](images/blocks/toolbox-auto-category-light.png#only-light){ .block loading=lazy }
    ![Auto-populated Category block set to Variables](images/blocks/toolbox-auto-category-dark.png#only-dark){ .block loading=lazy }

5. Click **Save**.

!!! warning "Don't make Variables twice"
    A Category block named "Variables" next to an Auto-populated Variables block gives students two Variables categories, and one of them is empty. Use the Auto-populated block on its own.

To give students only the blocks each level needs, see [Reduced toolbox](reduced-toolbox.md).

To give a block's dropdown fewer options in this level, see [Limit a dropdown's options in one level](reference/console-recipes.md#limit-a-dropdowns-options-in-one-level).

### The default toolbox

A new level's toolbox has these categories: Behaviors, Sprites, Events, World, Location, Game Design, AI, Math, Logic, Loops, Text, Colour, Variables, Functions.

### Block catalog <span class="status unverified">Not yet tested</span>

The `block_catalog`, `blocks_always_in_toolbox` and `lock_earlier_blocks` settings live in the [JSON properties](reference/json-properties.md) box.
