# Archived: How to build a lab block

Removed from `docs/prompt-blocks/index.md` on 2026-12-02. Building lab blocks is engineering's work, so the guide doesn't tell them how. This folder is outside `docs/`, so the site doesn't publish it. The text below is unchanged from the page.

---

## How to build a lab block

For launch, each block becomes a lab block that engineering adds to Sprite Lab 2.

1. Open [Blockly Developer Tools](https://raspberrypifoundation.github.io/blockly-samples/examples/developer-tools/index.html). It runs online with nothing to install, and it saves blocks in your browser.
2. Add the block's inputs and fields, and pick its shape: a stack block (`previousStatement`/`nextStatement`) or a value block (`output`).
3. Export the **JSON** block definition and the **JavaScript** code stub.
4. Make three changes for Sprite Lab 2:
    - Name it `spritelab2_…`.
    - Replace `colour` with the lab's `style` (`BlockStyles.DEFAULT` for AI blocks, `BlockStyles.TEXT` for text blocks).
    - Change the code stub to call a lab command, as `set system prompt` does: `setSystemPrompt(...)`.
5. Try the block in the playground, then hand the definition to engineering.

Level Builder's `/pools` editor uses a different format (`blockText` and `args`). See [Pool block code](#pool-block-code) and [Create new blocks](../create-new-blocks.md).
