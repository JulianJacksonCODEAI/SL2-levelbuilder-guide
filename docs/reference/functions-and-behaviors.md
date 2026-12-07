# Functions and behaviors <span class="status tested">Tested</span>

How functions and behaviors work in Sprite Lab 2. Several function settings from old Sprite Lab do nothing here.

## How students make a function

1. Open the **Functions** category. It has one block, **do something**.
2. Drag it onto the workspace. Click the name to rename it.
3. Put blocks inside it.
4. Open **Functions** again. It now has a call block for the function. Snap the call into a script, for example under **when run**.

Students edit the function right on the workspace. There is no pop-up function editor. Right-click a call and choose **Highlight function definition** to find the function.

Functions can't take inputs or return values.

## Each scene has its own functions

A function belongs to the scene it's in. The **Functions** category in another scene doesn't list it. If two scenes need the same function, build it in each scene.

## Function settings on the edit page

These settings are under **Blockly Options** on the edit page. None of them does anything in Sprite Lab 2.

| Setting | In Sprite Lab 2 |
|---|---|
| Use modal function editor | Does nothing. Students edit functions on the workspace, ticked or not. To stop students changing a function, [lock and collapse it](../lock-a-function.md). |
| Make shared functions and behaviors available | Does nothing. No shared behaviors load. |
| Auto-open function definition | Does nothing. |
| Enable param editing in function blocks | Does nothing. Functions have no inputs. |

## Don't hide a function

Sprite Lab 2's right-click menu has no **Make invisible to users** item, but a block's saved JSON can still hide it. A hidden function stops the program. The browser console shows `SpriteLab2 execution error (program halted): paint_sky is not defined`, but students see no error.

To keep setup code away from students, [lock and collapse the function](../lock-a-function.md) instead. See [Setup tricks](../setup-tricks.md).

## Behaviors

Sprite Lab 2 has three behaviors: **moving left**, **moving with arrow keys** and **patrolling left and right**. Students start one with **sprite begins**. See [Blocks](blocks.md#behaviors).

You can't add your own behaviors:

- There's no **Create a Behavior** button.
- A behavior definition pasted into the starter code is hidden from students and never runs. **sprite begins** with that behavior does nothing, and there's no error.
- The **Auto-populated Category** block offers only Functions and Variables, not Behaviors.

<details class="info" markdown>
<summary>How it was tested</summary>

- Tested 2026-12-02 as a student: built, ran, then **Start Over** and ran again.

</details>
