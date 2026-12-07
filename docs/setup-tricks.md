# Setup tricks

## Hide setup code in a locked function <span class="status tested">Tested</span>

Sprite Lab 2 has no initialization blocks (hidden code that runs first; see [Limits](reference/known-bugs.md#limits)). The closest option is a function that students can see but can't open or change.

1. In start mode, put the setup blocks inside a function.
2. Run the [lock recipe](reference/console-recipes.md#lock-and-collapse-a-function) in the browser console.
3. Click **Save**. Students now see one closed block they can't open, edit, move or delete.

    ![collapsed, locked function](images/blocks/function-locked-light.png#only-light){ .block loading=lazy }
    ![collapsed, locked function](images/blocks/function-locked-dark.png#only-dark){ .block loading=lazy }

!!! danger "Don't make it invisible"
    Setting the function to invisible stops the program. The browser console shows `SpriteLab2 execution error (program halted): … is not defined`. Students see no error. <span class="status tested">Tested</span> 2026-12-02. See [Functions and behaviors](reference/functions-and-behaviors.md#dont-hide-a-function).

## Set a background before students' code <span class="status tested">Tested</span>

There's no level setting for a starting background. Set it in the starter code instead:

1. In start mode, put **set background to** (a picture from the [Images tab](image-generator.md)) or **set background color** in a function, for example `set_up_world`.
2. Put a call to that function first under **when run**.
3. To keep students from changing it, [lock and collapse](reference/console-recipes.md#lock-and-collapse-a-function) the function, then **Save**.

Each scene has its own **when run** and its own functions. Every scene that needs the background needs its own copy of the function and the call. See [Each scene has its own functions](reference/functions-and-behaviors.md#each-scene-has-its-own-functions). Tested 2026-12-02: a locked, collapsed function that sets the background color changed the preview as soon as it was called from **when run**.

## Other tips

| Tip | Status |
|---|---|
| Click **Start Over** after every starter code save, or you'll keep seeing your old project. | <span class="status tested">Tested</span> |
| For Variables and Functions, use the Auto-populated Category block on its own. | <span class="status tested">Tested</span> |
| In the JSON box, each key replaces its whole value. To change one item, copy the whole value, edit it and paste it back. `null`, empty or `false` removes the key. | <span class="status tested">Tested</span> |
| After a console change, wait a few seconds before you click **Save**, then reload to check. | <span class="status unverified">Not yet tested</span> |
| Exemplars don't work on Sprite Lab 2 levels right now (reported 2026-12-07). Keep the exemplar in a cloned level. | <span class="status no">Doesn't work right now</span> |
