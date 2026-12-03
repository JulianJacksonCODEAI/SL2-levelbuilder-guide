# Block config <span class="status tested">Tested</span>

What you can put in a pool block's **Config**, and what each part does in Sprite Lab 2. How to make a block: [Create new blocks](../create-new-blocks.md).

<details class="info" markdown>
<summary>How this was tested</summary>

On 2026-12-02, test blocks using every input on this page were loaded into a test level's start mode (in the browser only, never saved). Each one was run under **when run**, and its helper code printed what it received with `console.log`. The form messages were checked on an unsaved **New Block** page. GamelabJr's own blocks were read for the examples. The [Level Builder wiki](https://github.com/code-dot-org/code-dot-org/wiki/Sprite-Lab-Block-Pools-Overview) describes the same config for old Sprite Lab.

</details>

## Inputs

Each `{NAME}` in `blockText` needs an entry in `args` with the same `name`. The entry's other keys decide what kind of input it is. The easiest start is to copy the entry from the GamelabJr block in the last column.

| Input | `args` entry | Your function gets | Copy from |
|---|---|---|---|
| Socket for a number | `{"name": "NUM", "type": "Number"}` | A number | `gamelab_moveForward` |
| Socket for text | `{"name": "QUESTION", "type": "String"}` | Text | `gamelab_setPrompt` |
| Socket for anything | `{"name": "TEXT1"}` | Whatever is plugged in | `gamelab_spriteSayTime` |
| Socket for a sprite | `{"name": "SPRITE", "type": "Sprite"}` | The sprite | `gamelab_moveForward` |
| Socket for a location | `{"name": "LOCATION", "type": "Location"}` | `{x, y}` | `gamelab_makeNewSpriteAnon` |
| Socket for a behavior | `{"name": "BEHAVIOR", "type": "Behavior"}` | The behavior | `gamelab_addBehaviorSimple` |
| Socket for a color | `{"name": "COLOR", "type": "Colour"}` | Text such as `"#ff0000"` | `gamelab_setBackground` |
| Typed-in number | `{"name": "DISTANCE", "type": "Number", "field": true}` | A number | `gamelab_locationModifier` |
| Typed-in text | `{"name": "SPEECH", "type": "String", "field": true}` | Text. Quotes students type are handled for you. | `gamelab_spriteSay` |
| Dropdown | `{"name": "UNIT", "type": "String", "options": [["seconds", "seconds"], ["frames", "frames"]]}` | The chosen value as text | `gamelab_atTime` (see [Dropdowns](#dropdowns)) |
| Costume picker | `{"name": "ANIMATION_NAME", "customInput": "costumePicker"}` | The costume's name, such as `"Sprite 1"` | `gamelab_makeNewSpriteAnon` |
| Background picker | `{"name": "IMG", "customInput": "backgroundPicker"}` | The background's name, or `null` if none is picked. Lists the level's backgrounds. | `gamelab_setBackgroundImageAs` |
| Sound picker | `{"name": "SOUND", "customInput": "soundPicker"}` | A sound path such as `"sound://category_digital/ping.mp3"`. Clicking it opens **Choose Sounds**. | `gamelab_playSound` |
| Location picker | `{"name": "LOCATION", "customInput": "locationPicker"}` | `{x, y}` | `gamelab_location_picker` |
| Variable menu | `{"name": "VAR", "variableInput": true}` | The variable's value | `gamelab_ifVarEquals` |
| Socket for a variable's name | `{"name": "VAR", "customInput": "variableNamePicker"}` | The name of the variable plugged in, as text (`"score"`) | `gamelab_setPrompt` |
| Blocks inside (C shape) | `{"name": "STATEMENT", "statement": true}` | A function. Call it to run the blocks inside. | `gamelab_ifVarEquals` |
| Line break | `{"name": "BREAK", "dummy": true}`, plus `"inline": false` on the block | Nothing. Text after it starts a new row. | `gamelab_showTitleScreen` |

!!! warning "Typed-in text boxes need one of four names"
    A typed-in text box (`"type": "String"` with `"field": true`) must be named `SPEECH`, `TEXT`, `TEXT1` or `TITLE`. Shared projects are checked for bad words through those names, so the form won't save any other name. A typed-in number can have any name.

<details class="info" markdown>
<summary>More about inputs</summary>

- Inputs reach your function in the order they're listed in `args`.
- An empty socket arrives as `undefined`. An unpicked background arrives as `null`.
- A location picker on the block shows `y` counted up from the bottom of the stage (`50, 340`), but your function gets `y` counted down from the top (`{"x": 50, "y": 60}`).
- `"field": false` is the same as leaving `field` out: a socket.
- The form also accepts `spritePicker`, `behaviorPicker`, `limitedColourPicker`, `spritePointer`, `variableFieldNamePicker`, `bitmap` and `bitmapSingle`. These weren't tested in Sprite Lab 2. <span class="status unverified">Not yet tested</span>

</details>

## Dropdowns

Each option is a pair: the words students see, then the value your function gets.

```json title="Config"
{
  "func": "pickRule",
  "blockText": "rule {RULE}",
  "args": [
    {"name": "RULE", "type": "String",
     "options": [["follow", "follow"], ["avoid", "avoid"]]}
  ],
  "style": "default"
}
```

With `"type": "String"`, the value is passed as text. GamelabJr blocks do the same thing without `type`, by writing each value with escaped quotes: `["follow", "\"follow\""]`. Both work.

To offer fewer options in one level without changing the block, see [Limit a dropdown's options in one level](console-recipes.md#limit-a-dropdowns-options-in-one-level).

!!! danger "A dropdown needs `type` or quotes"
    Without either, the block passes the form's check but the program stops when it runs. The stage just stops changing, and the browser console says `SpriteLab2 execution error (program halted): avoid is not defined`.

## Event blocks

An event block starts its own script, like **when clicked**. Add `"eventBlock": true`. The blocks snapped under it reach your function as a function, after the other inputs.

```json title="Config"
{
  "func": "afterSeconds",
  "blockText": "after {NUM} seconds",
  "args": [{"name": "NUM", "type": "Number", "field": true}],
  "eventBlock": true,
  "style": "event_blocks"
}
```

```js title="Helper code"
function afterSeconds(seconds, callback) {
  atTime(seconds, "seconds", callback);
}
```

- It has no notch on top, so nothing snaps above it.
- Events and timers don't fire in the start mode preview. Press **Run scene** to test them.
- `atTime` is the lab command behind GamelabJr's **at [ ] seconds** block. [Find the command a block runs](console-recipes.md#find-the-command-a-block-runs).

## Value blocks

Add `"returnType"` to make a block that plugs into a socket, and `return` a value from your function. For example, `"returnType": "Boolean"` makes a true/false block. The [prompt blocks](../prompt-blocks/index.md) include a tested one, **[text] contains [ ]**.

## Styles

`style` sets the block's color, which tells students what kind of block it is. The wiki's `color` key (HSV numbers) does nothing in Sprite Lab 2: the block stays the default color.

| What the block does | `style` |
|---|---|
| Makes sprites, or points to sprites | `sprite_blocks` |
| Changes sprites that exist | `default` |
| Gives a location | `location_blocks` |
| Event (starts a script) | `event_blocks` |
| Behaviors | `behavior_blocks` |
| Loops | `loop_blocks` |
| True/false checks and if | `logic_blocks` |
| Variables | `variable_blocks` |
| Numbers | `math_blocks` |
| Text | `text_blocks` |
| Colors | `colour_blocks` |
| Changes the world, not a sprite (background, title, sound) | `world_blocks` |

The other names the lab accepts are `setup_blocks`, `procedure_blocks`, `lab_blocks` and `ai_blocks`. A misspelled style is caught by the form ("Did you mean …?").

## Keys to leave out

| Key | Why |
|---|---|
| `color` | Ignored. Use `style`. |
| `name` | The form names the block from `func`. Adding `name` breaks the Block Preview. |
| `miniToolboxBlocks` | The lab's code removes it (it's the **+** on old **when clicked** blocks). |
| `tooltip` | Doesn't exist. |
