# Helper libraries <span class="status tested">Tested</span>

The **Helper Libraries** list on the edit page still works in Sprite Lab 2. The code of each selected library loads before the student's program runs.

!!! warning "Keep NativeSpriteLab selected"
    A new level has **NativeSpriteLab** selected. Sprite Lab 2 needs it to move the game forward each frame. Without it, the program runs with no error, but nothing moves. To add another library, Cmd-click it on a Mac (Ctrl-click on Windows) so NativeSpriteLab stays selected. A plain click replaces the selection.

## What each library does

| Library | In Sprite Lab 2 |
|---|---|
| NativeSpriteLab | Runs the game each frame. Keep it selected. |
| zGameDev | Loads no code. It turns on platform physics: gravity, landing on platform blocks, and the on-screen arrow buttons. See [Platform games need zGameDev](#platform-games-need-zgamedev). |
| Other libraries, such as zValidationHelperFunctions or zCriterionValidationLibrary | Load. A pool block's helper code can call their functions. Their validation functions do nothing, because the **Validation** box [never runs](../checklists.md#what-works-in-sprite-lab-2). |

## Platform games need zGameDev

The platform blocks, such as **make platform player at grid location** and **set gravity direction**, only work when **zGameDev** is selected.

1. On the edit page, find **Helper Libraries**.
2. Cmd-click **zGameDev** on a Mac (Ctrl-click on Windows), so both **NativeSpriteLab** and **zGameDev** are selected.
3. Click **Save and publish**.

Without zGameDev, the player stays where it starts. With it, **set gravity direction** works like this:

| Gravity direction | What the player does |
|---|---|
| Down (the default) | Falls and lands on the platform blocks below. |
| Up | Rises and stops under the platform blocks above. |
| None | Stays where it starts. |

## Call a library from a pool block

A pool block's helper code loads after the libraries, so it can call any function a selected library defines. For example, with **zValidationHelperFunctions** selected, a block's helper code can call `checkOneSprite()`. Without the library, the function is undefined. See [Create new blocks](../create-new-blocks.md) for helper code.

Libraries are shared. Changing a library changes every level that selects it.

<details class="info" markdown>
<summary>Sources</summary>

- The lab's code: `apps/src/p5lab/spritelab/lab2/SpriteLab2Engine.js` (`initForLevel`, `loadHelperLibraries`) and `platformPhysics.ts` in the [code-dot-org repository](https://github.com/code-dot-org/code-dot-org).
- The old Sprite Lab pages on the [Level Builder wiki](https://github.com/code-dot-org/code-dot-org/wiki/For-Levelbuilders): SpriteLab Validation Overview, zCriterionValidationLibrary and zValidationHelperFunctions.

</details>
