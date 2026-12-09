# Level modes <span class="status tested">Tested</span>

A level's **Kind** decides which tabs students see. Set it in the **Level mode (Lab2 only)** section of the edit page, then click **Save and publish**.

![The Level mode (Lab2 only) section of the edit page, with Kind set to Free play](images/levelbuilder/level-mode.png){ .screenshot }

| Kind | Tabs students see | Settings it shows |
|---|---|---|
| None | Images, Code, Play (students can edit scenes) | None |
| Code | Code, Play | Enable the Images tab and start on it |
| Play | Play | Enable the Images tab and start on it |
| World | World, Play | Image type, Image role, Palette roles, Enable the Images tab |
| Image | Images | Image type, Image role, One image, Image upload, Learning modal, Image source |
| Free play | Code, Images, World, Play | Image upload, Learning modal, Image source |

## What changes with each setting

- **Free play** also gives students unlimited image generations, drawing tools, scene editing, and instructions that start collapsed.
- On a **World** level, ticking **Enable the Images tab** adds One image, Image upload, Learning modal and Image source.
- Setting **Image type** to **Sprite** adds **Image subject** (Character or Object).

!!! note "Check the student view"
    As a levelbuilder you may see a **Code** tab on a World level that the editor doesn't list. Check the level as a student before you rely on the tab list.

## One image

With **One image** ticked (`oneImage: true`) on an Image level: <span class="status tested">Tested</span> 2026-12-03 and 2026-12-09

- The Images tab opens with nothing selected. **Delete** and **Generate** are hidden, and pictures already in the project can't be selected, so students can't regenerate a template's picture.
- **+** works once. After one **Generate**, **+** disappears and the student can **Regenerate** or edit only the picture they made.
- It's one picture per visit, not per student: after a reload, **+** is back, and the picture they made earlier can't be selected.
- The new picture is named `Sprite 1`, `Sprite 2` and so on, in order (not from the prompt). **Regenerate** keeps the name. Set **Image role** so later levels can find it by role.
- The **Animated** switch (idle, walk and jump poses) always shows. No setting turns it off.

!!! warning "Learning modal"
    **Learning modal** (`learning: true`) adds an explainer after the first picture. Its text says AI "learned", which some courses' wording rules don't allow. Read it before you turn it on.

## Settings you can only set in JSON

These level mode settings are in the lab's code but have no field in the Level mode editor. They were tried with [Try settings without saving](reference/console-recipes.md#try-settings-without-saving) <span class="status tested">Tested</span> 2026-12-09, unless marked. A way to save them on a level hasn't been checked: ask the Student Learning team before you plan a lesson around them.

| Setting | What it does |
|---|---|
| `extraTabs` | Adds tabs to the level's own, for example `["Images"]` on a Code level, so students can go back and change a picture. The level still opens on its first tab. |
| `startTab` | The tab the level opens on, such as `"Images"`. Ignored unless the level shows that tab. |
| `noNewImages` | Hides **New image**. Students can still regenerate or draw on the pictures they have. |
| `noDeletingImages` | Hides **Delete image**. Use it when a later level needs a picture made earlier. |
| `limitedPaintTools` | Removes the brush sizes: one brush and a fixed set of colors. |
| `imageKinds` | The kinds of picture the Images tab lists, for example `["sprite"]`. <span class="status unverified">Not yet tested</span> |
| `generationLimit` | How many pictures a student can generate in one visit, across all pictures. <span class="status unverified">Not yet tested</span> |

```json title="Level mode: a Code level that opens on the Images tab"
{"kind": "code", "extraTabs": ["Images"], "startTab": "Images", "noNewImages": true, "noDeletingImages": true}
```

In the test, this level opened on **Images**, showed **Images** and **Code** (and a greyed-out **World**), and had no **New image** or **Delete image** button.
