# Callouts, hints and templates

What the edit page's level type sections do in Sprite Lab 2: callouts, hints, templates, predict levels, bubble choice, example solutions, and making a level from a project. The [Level Builder wiki](https://github.com/code-dot-org/code-dot-org/wiki/For-Levelbuilders) describes these for older labs.

## What works in Sprite Lab 2

Every row was tested unless it's marked otherwise.

| Edit page section | In Sprite Lab 2 |
|---|---|
| **Additional properties (JSON)**: `callouts` | Works. Shows an arrow at a tab, the scene menu or **Finish**. See [Callouts](#callouts). |
| **Callouts** | Does nothing. Use the `callouts` key instead. |
| **Authored Hints** | Does nothing. Students see no hint. |
| **Special Level Types**: **Project Template Level Name** | The level starts from the template level's start code. See [Templates](#templates). <span class="status partial">Tested in part</span> |
| **Special Level Types**: **Contained Level Names** (predict levels) | Unknown. <span class="status unverified">Not yet tested</span> |
| **Bubble Choice & Lesson Extras** | Unknown. <span class="status unverified">Not yet tested</span> |
| **Example Solutions** | Example solutions and exemplars don't work right now (reported 2026-12-07). Its help text points to old Sprite Lab. See [Example solutions](#example-solutions). <span class="status no">Doesn't work right now</span> |
| **Level from a project** | No tool. Copy scenes into start mode with the console. See [Level from a project](#level-from-a-project). |

## Callouts

<span class="status tested">Tested</span> 2026-12-03

A callout is a bouncing arrow that points at part of the screen. Use one to show students where to click next.

Add callouts with the `callouts` key in **Additional properties (JSON)**, then click **Save additional properties**. The value is a list. The lab shows the first callout whose `when` conditions all hold. When none hold, there's no arrow.

```json title="Additional properties (JSON)"
{
  "callouts": [
    {"target": "continue-button", "direction": "down", "when": {"done": [0]}},
    {"target": "images-tab", "when": {"tabNot": "Images", "notDone": [0]}}
  ]
}
```

With a one-item [checklist](../checklists.md), this points at the **Images** tab until the item is done, then at **Finish**.

| Key | What it does |
|---|---|
| `target` | Where the arrow points: `images-tab`, `world-tab`, `code-tab`, `scene-menu` (the scene button under the workspace), `scene-option` (one scene in the open scene menu) or `continue-button` (**Finish** or **Continue** in the instructions panel). |
| `scene` | For `scene-option`: the scene's id. See [List scene ids](console-recipes.md#list-scene-ids). |
| `direction` | Which way the arrow points: `up` (the default), `down` or `left`. |
| `fallback` | Where the arrow goes while the target isn't on screen, as `{"target": …, "direction": …}`. For example, point at `scene-menu` until the student opens the menu. |
| `when` | The conditions. Leave it out to show the arrow all the time. |

| `when` condition | The arrow shows while… |
|---|---|
| `"done": [0, 2]` | These checklist items are done. Items count from 0. |
| `"notDone": [1]` | These checklist items aren't done yet. |
| `"tabNot": "Images"` | The student isn't on this tab: `World`, `Code`, `Images` or `Play`. |
| `"sceneNot": "scene-1"` | The student isn't editing this scene. <span class="status unverified">Not yet tested</span> |

!!! note "Old callouts don't work"
    The **Callouts** section of the edit page makes pop-up callouts for older labs. They don't show in Sprite Lab 2, and `#triggercallout=` links in the instructions only change the page address.

## Authored hints

<span class="status tested">Tested</span> 2026-12-03

The **Authored Hints** section does nothing in Sprite Lab 2. A level with a hint showed no light bulb and no hint text, before or after **Start Over**. Put help in the instructions or a [checklist](../checklists.md) instead.

## Templates

<span class="status partial">Tested in part</span> 2026-12-03

A template level holds starter code that several levels share. On each level that uses it, type the template level's name in **Project Template Level Name** (in **Special Level Types**) and save. The template should be a Sprite Lab 2 level with the same **Level Subtype**. The edit page warns that different subtypes can cause problems.

What students saw:

- The template's start code replaced the level's own. Every scene came from the template, and the level's own scenes didn't show.
- **Start Over** went back to the template's start code.
- Block locks set in the template, such as undeletable and immovable, stayed.
- A student who already had work on the level kept it until **Start Over**.

<span class="status unverified">Not yet tested</span>:

- Saving the field with a real template level. The test loaded a template's start code into the lab without saving.
- Whether students' work carries from one level to the next. The edit page says levels with the same template share one student project.
- Whether the template's toolbox replaces the level's.

## Predict levels

<span class="status unverified">Not yet tested</span>

In older labs, a predict level shows a question in the instructions panel. You make a free response level and put its name in **Contained Level Names**. Testing this needs a saved change and a free response level. Sprite Lab 2's edit page has no predict settings section.

## Bubble choice

<span class="status unverified">Not yet tested</span>

Testing needs a Bubble Choice parent level. A level that's one of the choices fills in **Bubble Choice & Lesson Extras**:

- **Display name**: the name students click. 25 characters or fewer.
- **Level description**: why a student would choose this level. 200 characters or fewer.
- **Optional thumbnail URL**: a picture to use instead of the default one.

The parent level lists its choices by level name. See the [wiki page](https://github.com/code-dot-org/code-dot-org/wiki/Making-a-Bubble-Choice-Level).

## Example solutions

<span class="status no">Doesn't work right now</span> (reported 2026-12-07)

Example solutions and exemplars don't work in Sprite Lab 2 right now, so keep an example solution in a cloned level instead. The **Example Solutions** box asks for a project from `studio.code.org/projects/spritelab`, which is old Sprite Lab. In the lab's code, Sprite Lab 2 shows teachers an exemplar link instead, when the level is in a lesson and has an exemplar saved. See [Solution and exemplar](editors-and-menu.md#solution-and-exemplar).

## Level from a project

<span class="status tested">Tested</span> 2026-12-03

Sprite Lab 2 has no tool that turns a project into a level. Build the starter code in start mode. To reuse a scene you built in your own copy of a level, copy it with the console: [Copy a scene into start mode](console-recipes.md#copy-a-scene-into-start-mode).

<details class="info" markdown>
<summary>How it was tested</summary>

- Tested 2026-12-03 as a student: Run, then **Start Over** and Run again.
- Level 105336, in the student view. Each setting was added to the level in the browser for one test and never saved. Then: **Start Over**, Run, **Start Over**, Run.
- Callouts: `images-tab` with `tabNot`, then `scene-menu` and `continue-button` with a one-item `play` checklist, then `scene-option` with a `scene-menu` fallback. The arrow moved as the table above says. After **Run**, a `play` item stays done, so the arrow stayed at **Finish** after **Start Over**.
- Old callouts and hints: a callout with a `#triggercallout=` link in the instructions, and one authored hint. Clicking the link showed nothing. No hint showed.
- Templates: a template with one scene that set the background to red. After **Start Over**, the level had only that scene, and **Run** showed red, before and after a second **Start Over**.
- Copy a scene: a scene from the student view was loaded into a new start-mode scene. **Run scene** showed it. The page was left without saving.
- The lab's code: the server sends every level setting to the lab, so hints and old callouts reach it, but Sprite Lab 2 doesn't read them. A template level's start code is sent as the level's template code.

</details>
