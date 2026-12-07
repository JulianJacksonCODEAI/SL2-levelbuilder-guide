# Instructions, video and other settings

What the rest of the edit page does in Sprite Lab 2: the instructions settings, teacher-only text, the Blockly options, video, submitting, control buttons, animations, preloading and sharing. Most of these were made for older labs, and many do nothing here. Tested 2026-12-03 as a student: Run, then **Start Over** and Run again.

## What works in Sprite Lab 2

| Edit page setting | In Sprite Lab 2 | Status |
|---|---|---|
| **Long Instructions** | Shows Markdown, HTML and pictures. Block XML shows nothing. See [Instructions](#instructions). | <span class="status tested">Tested</span> |
| **Short Instructions**, **Mark Instructions as Important**, **Instructions Icon**, **Text to speech overrides** | Do nothing. | <span class="status tested">Tested</span> |
| **Teacher Only Markdown** | Not shown on the level page, even to a teacher. See [Teacher Only Markdown](#teacher-only-markdown). | <span class="status partial">Tested in part</span> |
| **Hide Share and Remix buttons in header** | Works. See [Share and Remix buttons](#share-and-remix-buttons). | <span class="status tested">Tested</span> |
| **Submittable** | Works. **Finish** becomes **Submit Work**. See [Submit Work](#submit-work). | <span class="status partial">Tested in part</span> |
| **Embed** | Does nothing. Students still see the workspace. | <span class="status tested">Tested</span> |
| **Don't let users mutate (add or remove) branches to if/else blocks** | Does nothing. The **if** block keeps its **+** button. | <span class="status tested">Tested</span> |
| **Enable mini toolbox for event blocks** | Does nothing. | <span class="status tested">Tested</span> |
| **Pre-initialized Blockly Variables** | Does nothing. No variables are added. | <span class="status tested">Tested</span> |
| **Min workspace height**, **Ideal block number**, **Goal Override Object** | Do nothing. | <span class="status tested">Tested</span> |
| **Skin** | Leave it as `gamelab`. | <span class="status unverified">Not yet tested</span> |
| **Video** (video key, **Never autoplay video**) | Does nothing. No video plays or shows, with or without **Never autoplay video**. See [Video](#video). | <span class="status tested">Tested</span> |
| **Controls buttons**, **Don't show Pause Button** | Do nothing. A running program shows only **Stop** and **Restart game**. | <span class="status tested">Tested</span> |
| **Animations** section | Does nothing. See [Animations](#animations). | <span class="status tested">Tested</span> |
| **Preload asset list** | Does nothing. | <span class="status tested">Tested</span> |

## Instructions

<span class="status tested">Tested</span> 2026-12-03

**Long Instructions** is the only instructions box Sprite Lab 2 shows. It takes:

- Markdown: headings, lists, bold, links and `code`.
- HTML, such as `<b>` or `<span style="color: red">`.
- Pictures, as Markdown: `![description](https://…/picture.png)`. The picture must be on a web address students can open.

Block XML (`<xml><block type="…"></block></xml>`), which old Sprite Lab drew as a block picture, shows nothing. To show a block, use a screenshot.

**Short Instructions**, **Mark Instructions as Important**, **Instructions Icon** (the character next to the instructions) and **Text to speech overrides** change nothing students see.

## Teacher Only Markdown

<span class="status partial">Tested in part</span> on the level page, 2026-12-03

Text in **Teacher Only Markdown** didn't show on the level page, even when signed in as a teacher, before or after saving it. The instructions panel has no teacher tab. <span class="status unverified">Not yet tested</span>: a level inside a lesson. Until that's checked, put teacher notes in the lesson plan.

## Video

<span class="status tested">Tested</span> 2026-12-03

In older labs, the **Video** setting plays a video when the level opens, or shows it under the workspace when **Never autoplay video** is ticked. In Sprite Lab 2 neither happens: the level opens with no video and no video button. To show students a video, use a video level before the Sprite Lab 2 level, or link to the video in the instructions.

## Share and Remix buttons

<span class="status tested">Tested</span> 2026-12-03

With **Hide Share and Remix buttons in header** unticked, students see **Share** and **Remix** at the top of the page. Tick it to hide both. Tick it on most levels, and leave the buttons on at the end of a project, when students may want to share their work.

## Submit Work

<span class="status partial">Tested in part</span> 2026-12-03

With **Submittable** ticked, the **Finish** button becomes **Submit Work**. It stays grey, with the tip "To submit, edit and run your code", until the student changes the code and runs it. <span class="status unverified">Not yet tested</span>: what happens after a student clicks it. The lab's code changes the button to **Unsubmit**, so students can take a submission back.

## Animations

<span class="status tested">Tested</span> 2026-12-03

The **Animations** section is for old Sprite Lab's costumes. None of its settings change a Sprite Lab 2 level:

- **Use default sprites as starting animation JSON** and **Starting Animation JSON** add no images. A level's images are the ones you make in the [Images tab](../image-generator.md) in start mode.
- **Hide the Animation Tab** and **Start in the Animation Tab** don't change the tabs. The [level mode](../level-modes.md) decides whether students see the Images tab.
- **All animations should be a single frame** does nothing.

<details class="info" markdown>
<summary>How it was tested</summary>

- Level 105336, in the student view. Each setting was added to the level in the browser and never saved, except Video and Teacher Only Markdown (below). Then: **Start Over**, Run.
- Instructions: Long Instructions with a heading, a picture, bold and red HTML text, and a block in XML. The picture, bold and red text showed; the block didn't. Short Instructions, Important, an Instructions Icon and Teacher Only Markdown were added at the same time. None showed, and the left side of the panel still had only **Instructions**.
- Share and Remix: ticked, both buttons went away; unticked, both came back.
- Submittable: **Finish** became a grey **Submit Work** with the tip. It wasn't clicked.
- Embed, if/else, mini toolbox, variables (`score,lives`), min workspace height (2000), ideal block number, control buttons (all four arrows) and Pause: after **Start Over**, the workspace, the **if** block, the variable list and the buttons while running were the same as before.
- Animations: default sprites off, a starting animation JSON with one costume, Hide Animation Tab off and Start in Animation Tab on. After **Start Over**, the level opened on the **Code** tab and the Images list had only the level's own image. On 105336, **Hide the Animation Tab** is ticked and students still see the Images tab.
- Video and Teacher Only Markdown: saved on 105336 with a real video and a line of teacher text, then the level was opened as a teacher. Both reached the lab, but no video played or showed and no teacher text appeared. Then **Never autoplay video** was ticked and saved: still no video. All three were cleared and saved again after the test.
- The lab's code: Sprite Lab 2 runs student code with its own settings (helper libraries, pool blocks and no control buttons), so the old Sprite Lab settings never reach it. The text-to-speech overrides and the preload list aren't read anywhere in the lab.

</details>
