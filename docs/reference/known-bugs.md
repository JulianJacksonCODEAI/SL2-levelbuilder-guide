# Limits and changes

Each block's status and known issues are on [Blocks](blocks.md). This page covers limits that aren't about one block.

## Limits

| Issue | Status |
|---|---|
| Initialization blocks don't exist. `/edit_blocks/initialization_blocks` has no editor or **Save** button: it opens your own copy of the level. Blocks you add there save only to your copy and run as ordinary scene code. Nothing reaches the level, so after **Start Over** they're gone and never run before students' code. Use a [locked function](../setup-tricks.md) instead. Tested again 2026-12-02. | <span class="status tested">Tested</span> |
| Only the start and toolbox editors work. The solution, required and recommended block editors open your own copy of the level, and Sprite Lab 2 never reads required or recommended blocks. See [Editors and right-click menu](editors-and-menu.md). Tested 2026-12-03. | <span class="status tested">Tested</span> |
| **Disable Block** also stops every block under it in the stack, and students can't turn it back on. See [Editors and right-click menu](editors-and-menu.md#disable-block). Tested 2026-12-03. | <span class="status tested">Tested</span> |
| Start mode doesn't list pool blocks, even when the level's toolbox has them, and even on a cloned level. Students still get them. Load the level's toolbox into start mode with the [console](console-recipes.md#show-the-levels-own-toolbox-in-start-mode). Tested 2026-12-09. | <span class="status tested">Tested</span> |
| There is no AI Tutor in Sprite Lab 2. Use an AI Chat level next to the project. | <span class="status unverified">Not yet tested</span> |
| Variables don't carry across scenes. A value set in one scene is gone after **go to scene**. For different endings, make one scene per ending and go to the right one. Tested 2026-12-08. | <span class="status tested">Tested</span> |
| Contained levels (predict questions) don't show, and **Run** isn't locked. See [Predict levels](level-types.md#predict-levels). Tested 2026-12-09. | <span class="status no">Doesn't work</span> |
| The Preview panel shows the scene's first frame before **Run**, which can give away the answer to a prediction. | <span class="status tested">Tested</span> 2026-12-09 |
| The code shows whenever the game is stopped (before **Run** and after **Stop**). To keep text such as a password off a projector, move it into a [locked, collapsed function](../setup-tricks.md). Event blocks such as **when run** can't be collapsed. Tested 2026-12-08. | <span class="status tested">Tested</span> |
| **Share** on a levelbuilder account opens an empty old Sprite Lab project, not the level. Tested 2026-12-08. | <span class="status tested">Tested</span> |
| **when all prompts answered** didn't fire, and **when [key] pressed** didn't fire, in earlier tests. Neither is in the toolbox. | <span class="status unverified">Not yet tested</span> |
| Level settings are still being redesigned, so JSON keys may be renamed. | <span class="status unverified">Not yet tested</span> |
| The **Validation** box on the edit page is ignored. Its code never runs, and feedback strings never show. Use a [checklist](../checklists.md). | <span class="status tested">Tested</span> |
| The function settings on the edit page do nothing: **Use modal function editor**, **Make shared functions and behaviors available**, **Auto-open function definition** and **Enable param editing in function blocks**. See [Functions and behaviors](functions-and-behaviors.md#function-settings-on-the-edit-page). Tested 2026-12-02. | <span class="status tested">Tested</span> |
| Custom behaviors don't run. **sprite begins** with a behavior you defined does nothing, and there's no error. Only the three built-in behaviors work. See [Functions and behaviors](functions-and-behaviors.md#behaviors). Tested 2026-12-02. | <span class="status tested">Tested</span> |
| **Authored Hints** and the edit page's **Callouts** section do nothing. Students see no hint and no pop-up. Use the instructions, a checklist and the `callouts` JSON key. See [Callouts, hints and templates](level-types.md). Tested 2026-12-03. | <span class="status tested">Tested</span> |
| Most other old edit page settings do nothing: Short Instructions, Instructions Icon, Teacher Only Markdown (on the level page), Video, Embed, control buttons, Pause, the **Animations** section and more. **Hide Share and Remix buttons** and **Submittable** work. See [Other edit page settings](edit-page-settings.md). Tested 2026-12-03. | <span class="status tested">Tested</span> |
| Example solutions and exemplars don't work right now, including the exemplar page (`/levels/{level ID}/edit_exemplar`). Keep an example solution in a cloned level. See [Example solutions](level-types.md#example-solutions). Reported 2026-12-07. | <span class="status no">Doesn't work right now</span> |

## What changed from old Sprite Lab

The [Level Builder wiki](https://github.com/code-dot-org/code-dot-org/wiki/For-Levelbuilders) describes old Sprite Lab (2019 to 2024).

| Old Sprite Lab | Sprite Lab 2 |
|---|---|
| Sprite Lab level type | Sprite Lab level with **Enable Lab 2** ticked |
| JavaScript Validation box, `zCriterionValidationLibrary`, feedback strings | Ignored. Use the `objectives` [checklist](../checklists.md). |
| Helper libraries add code to the level | Still load. `zGameDev` now turns on platform physics. See [Helper libraries](helper-libraries.md). |
| Initialization blocks run hidden setup code | Not supported. Use a locked, collapsed function. |
| Start and toolbox XML in the Admin Box; press Run to save | Start mode and toolbox mode pages with a **Save** button |
| Block pools add blocks | Pools are still listed, but unsupported blocks are left out |
| A block's `color` key sets its color, from the wiki's color guide | `color` is ignored. Use `style` ([Block config](block-config.md#styles)). |
| Category **Experimental** puts a new block in the toolbox editor | Category doesn't place a new block. Add it to the level's toolbox with the console ([Create new blocks](../create-new-blocks.md)). |
| **Show Code** shows the commands behind blocks | No Show Code. Use the [console recipe](console-recipes.md#find-the-command-a-block-runs). |
| Animation library | Images tab with the AI image generator |
| 22 behaviors | 3 behaviors |
| Shared behaviors, and students can make their own with **Create a Behavior** | Not available. Custom behaviors don't run. |
| Students edit functions and behaviors in a pop-up (**Use modal function editor**) | Students edit functions on the workspace. The setting does nothing. |
| **Make invisible to users** hides a function that runs in the background | Not in the menu. A hidden function stops the program with "… is not defined". Lock and collapse the function instead. |
| Solution, required and recommended block editors | Not supported. Required and recommended blocks are never read. There's an exemplar page instead, but it doesn't work right now (reported 2026-12-07). See [Editors and right-click menu](editors-and-menu.md). |
| **Set limit** and **Lock to parent block** in the right-click menu | Not available. |
| Authored hints behind a light bulb | Not shown. Put help in the instructions or a checklist. |
| Pop-up callouts started by `#triggercallout=` links | Not shown. Use arrows from the [`callouts` key](level-types.md#callouts). |
| Making a level from a project | No tool. [Copy a scene into start mode](console-recipes.md#copy-a-scene-into-start-mode) with the console. |
| Block XML in the instructions shows a block picture | Shows nothing. Use a screenshot. |
| A `config` attribute in the block XML limits a dropdown's options | Still read. Add it with the [console](console-recipes.md#limit-a-dropdowns-options-in-one-level). |
| Costumes from the **Animations** section, an Animation tab | The section is ignored. Make images in the Images tab in start mode. |
| On-screen arrow buttons and a Pause button from **Control Buttons** | Not shown. Arrow buttons come with [`zGameDev`](helper-libraries.md#platform-games-need-zgamedev). |

<details class="info" markdown>
<summary>Sources</summary>

- The lab's code: `apps/src/p5lab/spritelab/lab2/` (`objectives.ts`, `types.ts`, `levelMode.ts`) in the [code-dot-org repository](https://github.com/code-dot-org/code-dot-org).
- Pull requests in that repository: 76798 (level mode editor), 75833 (objectives), 76944 (re-checking), 75906 (block catalog), 76727 and 76746 (start and toolbox modes), 77029 (auto-populated categories), 76874, 76916 and 76943 (image limits), 76985 (upload), 77041 (image moderation), 76756 (AI access), 76722 (ask AI with choices).

</details>
