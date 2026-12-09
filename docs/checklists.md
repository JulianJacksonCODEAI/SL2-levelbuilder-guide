# Checklists (objectives) <span class="status tested">Tested</span>

Sprite Lab 2 checks student progress with a checklist. It replaces the JavaScript **Validation** box from old Sprite Lab.

## What works in Sprite Lab 2

The edit page still shows the progress and code fields from old Sprite Lab. Only some of them do anything.

Every row was tested unless it's marked otherwise.

| Edit page field | In Sprite Lab 2 |
|---|---|
| **Additional properties (JSON)**: `objectives` | Works. The checklist on this page is the only way to check student progress. |
| **Helper Libraries** | Works. Libraries load, and `zGameDev` turns on platform physics. Keep **NativeSpriteLab** selected. See [Helper libraries](reference/helper-libraries.md). |
| **Validation** (JavaScript box) | Ignored. Code in the box never runs. |
| **Feedback strings** | Never show. They came from validation code, which doesn't run. |

## Add a checklist

1. On the edit page, open **Additional properties (JSON)**.
2. Paste an `objectives` key like the one below.
3. Click **Save additional properties**. This button saves the JSON on its own; you don't need the main Save button.

```json title="Additional properties (JSON)"
{
  "objectives": {
    "title": "**Make your game**",
    "collapsedText": "Make your game",
    "items": [
      {"id": "gen", "text": "Generate a character.", "check": {"kind": "generated", "imageType": "sprite"}},
      {"id": "place", "text": "Place it in the world.", "check": {"kind": "world", "changed": true}},
      {"id": "run", "text": "Press **Play**.", "check": {"kind": "play"}}
    ]
  }
}
```

Each item shows "To do" and changes to "Done" as soon as the student does it. **Finish** appears when every item is done.

!!! note
    The checklist `title` doesn't show when the level has instructions: the instructions take its place. Tested 2026-12-09.

## Check kinds

| Check | Passes when | Checked again if the student undoes it? |
|---|---|---|
| `generated` `{imageType?}` | The student generated an image on this level | No |
| `image` `{imageType}` | An image of that type exists | Yes |
| `world` `{role?, changed?}` | A cell shows an image with that role, or the grid changed | Yes |
| `block` `{type, under?, data?, fields?, scene?}` | A block of that type is in the code. `type` can be a list, and any of them counts. | Yes |
| `play` | The student pressed Play | No |
| `reach` `{role?, moved?}` | The player touched a sprite with that role, or moved | No |
| `scene` `{id}` | A jump landed on that scene | No |
| `editing` `{id}` | The student opened that scene in the editor | No |
| `rated` | The student rated a generated picture | No |

- With no `items`, students can continue right away.

## Show an item later

<span class="status tested">Tested</span> 2026-12-09

`shownWhen` takes a check, like `check`. The item stays hidden until that check passes. While it's hidden it doesn't hold back **Finish**. Once it shows, it stays, and the student must do it like any other item.

```json title="Additional properties (JSON)"
{
  "objectives": {
    "items": [
      {"id": "run", "text": "Press **Run**.", "check": {"kind": "play"}},
      {"id": "open", "text": "Open the scene **Ending**.",
       "check": {"kind": "editing", "id": "scene-2"},
       "shownWhen": {"kind": "play"}}
    ]
  }
}
```

In the test, the second item appeared as soon as the student pressed **Run**.

## Things to know

| What happens | Status |
|---|---|
| An item with no `check` stops the level with the error "Cannot read properties of undefined (reading 'kind')". Give every item a check. | <span class="status tested">Tested</span> 2026-12-09 |
| Two items can use the same check. Both tick together. | <span class="status tested">Tested</span> |
| Only `block`, `world` and `image` are checked again. The others tick once and stay done. | <span class="status tested">Tested</span> |
| A `block` check with `fields` passes only when each field equals the exact text, with the same case and punctuation. It can't tell that a student changed a field, but it can tell that they added a block with a set value, for example `{"kind": "block", "type": "...", "fields": {"POSITION": "right"}}`. | <span class="status tested">Tested</span> 2026-12-09 |
| `generated` counts **Generate**, not **Regenerate**. A "Regenerate your picture" step can't be its own item. | <span class="status tested">Tested</span> 2026-12-09 |
| Progress isn't saved. After a reload every item goes back to "To do", and a `generated` item needs a new **Generate**. | <span class="status tested">Tested</span> 2026-12-03 |
| A callout's `done` and `notDone` list item **positions** (0, 1, 2), not item ids. See [Callouts](reference/level-types.md#callouts). | <span class="status tested">Tested</span> 2026-12-09 |
