// Prompt-layer blocks for Sprite Lab 2: a PROPOSAL, not in the lab yet.
//
// Source of the ideas: the green-thumbs-up rows of "Possible GenAI Prompting
// Techniques" in the AI Discoveries Development Playbook FigJam (2026-11-30).
//
// Format: the same as the lab-owned blocks in
//   apps/src/p5lab/spritelab/lab2/blockly/blockDefinitions/*.ts
// (model: setSystemPrompt.ts). Each block is {definition, generator}.
// Blockly Developer Tools exports this JSON shape too; swap its `colour` for
// `style` and its generator stub for one that calls a runtime command.
//
// To ship (engineering):
//   1. Split into one file per block under blockDefinitions/ and add each to
//      labBlockDefinitions in blockDefinitions/index.ts.
//   2. Add the AI types to AI_BLOCK_TYPES in toolbox/aiBlocks.ts, and the text
//      types to the Text category.
//   3. Add the runtime commands to SpriteLab2Engine.js next to
//      library.commands.setSystemPrompt (sketch: engine-commands-sketch.js).
//   4. Memory needs no change to ai/text/askAi.ts: the engine writes the
//      earlier messages above the new question (engine-commands-sketch.js).
//
// Recommended set (2026-11-30): each block is used in the unit project
// or removes a lot of load early (Lessons 1-2). See PROMPT_LAYER_BLOCKS.
// PARKED_BLOCKS are kept for the record but not proposed.
//   5. Add tooltips and block text to localization (localizeBlocks.ts).

import {Order} from 'blockly/javascript';

import {BlockStyles} from '@cdo/apps/blockly/constants';
import {BlockJson, GeneratorFunction} from '@cdo/apps/blockly/types';

type LabBlock = {definition: BlockJson; generator: GeneratorFunction};

// ---------------------------------------------------------------------------
// 1. Core prompt layers (AI category). Each one adds a labeled line to the
//    student's part of the system prompt, after `set system prompt`.
// ---------------------------------------------------------------------------

export const SET_PERSONA_BLOCK_TYPE = 'spritelab2_setPersona';

export const setPersona: LabBlock = {
  definition: {
    type: SET_PERSONA_BLOCK_TYPE,
    message0: 'set persona to %1',
    args0: [{type: 'input_value', name: 'PERSONA', check: 'String'}],
    previousStatement: null,
    nextStatement: null,
    style: BlockStyles.DEFAULT,
    tooltip:
      'Tell the AI what role to play, like "a school librarian." Every ' +
      'ask AI block that runs after this one uses it.',
  },
  generator: (block, javascript) => {
    const persona =
      javascript.valueToCode(block, 'PERSONA', Order.NONE) || "''";
    return `setPersona(${persona});\n`;
  },
};

export const ADD_CONTEXT_BLOCK_TYPE = 'spritelab2_addContext';

export const addContext: LabBlock = {
  definition: {
    type: ADD_CONTEXT_BLOCK_TYPE,
    message0: 'add context %1 %2',
    args0: [
      {type: 'field_input', name: 'LABEL', text: 'Story so far:'},
      {type: 'input_value', name: 'VALUE'},
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    style: BlockStyles.DEFAULT,
    tooltip:
      'Give the AI a fact it needs, like the story so far. The label names ' +
      'the fact. Use the same label again to replace the old fact.',
  },
  generator: (block, javascript) => {
    const label = JSON.stringify(block.getFieldValue('LABEL'));
    const value = javascript.valueToCode(block, 'VALUE', Order.COMMA) || "''";
    return `addContext(${label}, ${value});\n`;
  },
};

export const SET_OUTPUT_FORMAT_BLOCK_TYPE = 'spritelab2_setOutputFormat';

export const setOutputFormat: LabBlock = {
  definition: {
    type: SET_OUTPUT_FORMAT_BLOCK_TYPE,
    message0: 'set output format to %1',
    args0: [{type: 'input_value', name: 'FORMAT', check: 'String'}],
    previousStatement: null,
    nextStatement: null,
    style: BlockStyles.DEFAULT,
    tooltip:
      'Tell the AI how to write its answer, like "Start with yes or no."',
  },
  generator: (block, javascript) => {
    const format = javascript.valueToCode(block, 'FORMAT', Order.NONE) || "''";
    return `setOutputFormat(${format});\n`;
  },
};

export const ADD_CONSTRAINT_BLOCK_TYPE = 'spritelab2_addConstraint';

export const addConstraint: LabBlock = {
  definition: {
    type: ADD_CONSTRAINT_BLOCK_TYPE,
    message0: 'add constraint %1',
    args0: [{type: 'input_value', name: 'RULE', check: 'String'}],
    previousStatement: null,
    nextStatement: null,
    style: BlockStyles.DEFAULT,
    tooltip:
      'Add a rule for the AI, like "Only talk about books." Rules help, ' +
      'but the AI may not always follow them.',
  },
  generator: (block, javascript) => {
    const rule = javascript.valueToCode(block, 'RULE', Order.NONE) || "''";
    return `addConstraint(${rule});\n`;
  },
};

// ---------------------------------------------------------------------------
// 2. Memory and one-step asking (AI category).
// ---------------------------------------------------------------------------

export const TURN_ON_MEMORY_BLOCK_TYPE = 'spritelab2_turnOnMemory';

/** Memory by pasting: from now on each ask AI question is sent with the last
    N saved questions and answers written above it. Answer-choice checks are
    not saved. Replaces the parked add to history / include last blocks. */
export const turnOnMemory: LabBlock = {
  definition: {
    type: TURN_ON_MEMORY_BLOCK_TYPE,
    message0: 'turn on memory: keep last %1 messages',
    args0: [{type: 'input_value', name: 'MESSAGES', check: 'Number'}],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    style: BlockStyles.DEFAULT,
    tooltip:
      'Each time you ask the AI, your program also sends the last few ' +
      'messages (questions and answers). They go above your new question. ' +
      'Set it to 0 to turn memory off.',
  },
  generator: (block, javascript) => {
    const count = javascript.valueToCode(block, 'MESSAGES', Order.NONE) || '0';
    return `turnOnMemory(${count});\n`;
  },
};

export const SAY_AI_ANSWER_BLOCK_TYPE = 'spritelab2_sayAiAnswer';

/** One-step ask: no variable and no "when answered" event. For Lessons 1-2,
    and in the project for one-off AI lines (an AI hint, wrong-guess
    feedback). */
export const sayAiAnswer: LabBlock = {
  definition: {
    type: SAY_AI_ANSWER_BLOCK_TYPE,
    message0: '%1 say AI answer to %2',
    args0: [
      {type: 'input_value', name: 'SPRITE', check: 'Sprite'},
      {type: 'input_value', name: 'PROMPT', check: 'String'},
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    style: BlockStyles.DEFAULT,
    tooltip:
      'Sends your question to the AI. The answer shows in a speech bubble ' +
      "when it arrives. The blocks below it don't wait.",
  },
  generator: (block, javascript) => {
    const sprite =
      javascript.valueToCode(block, 'SPRITE', Order.COMMA) || 'null';
    const prompt =
      javascript.valueToCode(block, 'PROMPT', Order.COMMA) || "''";
    return `sayAiAnswer(${sprite}, ${prompt});\n`;
  },
};

// CHANGED existing block: plain `[sprite] say [ ]` (pool block
// gamelab_spriteSay) takes typed text only today, so Lesson 4 needs a
// teaching tip to use `say ... for ... seconds` instead. Make SPEECH a value
// input, as in gamelab_spriteSayTime: {"name": "SPEECH", "field": false}.
// Pool blocks are shared across courses, so this is a request to the pool's
// owners, not an edit we make in Level Builder.

// ---------------------------------------------------------------------------
// PARKED: manual history. Replaced by turn on memory (less bookkeeping: two
// blocks per exchange and a role to pick). Not proposed.
// ---------------------------------------------------------------------------

export const ADD_TO_HISTORY_BLOCK_TYPE = 'spritelab2_addToHistory';

export const addToHistory: LabBlock = {
  definition: {
    type: ADD_TO_HISTORY_BLOCK_TYPE,
    message0: 'add to history role %1 message %2',
    args0: [
      {
        type: 'field_dropdown',
        name: 'ROLE',
        options: [
          ['user', 'user'],
          ['AI', 'ai'],
        ],
      },
      {type: 'input_value', name: 'MESSAGE', check: 'String'},
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    style: BlockStyles.DEFAULT,
    tooltip:
      'Save a message to send to the AI later. Use "user" for what the ' +
      'player said and "AI" for what the AI said.',
  },
  generator: (block, javascript) => {
    const role = JSON.stringify(block.getFieldValue('ROLE'));
    const message =
      javascript.valueToCode(block, 'MESSAGE', Order.COMMA) || "''";
    return `addToHistory(${role}, ${message});\n`;
  },
};

export const INCLUDE_HISTORY_BLOCK_TYPE = 'spritelab2_includeHistory';

export const includeHistory: LabBlock = {
  definition: {
    type: INCLUDE_HISTORY_BLOCK_TYPE,
    message0: 'include last %1 messages in prompt',
    args0: [{type: 'input_value', name: 'MESSAGES', check: 'Number'}],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    style: BlockStyles.DEFAULT,
    tooltip:
      'Send the last few saved messages with every ask AI block. The AI ' +
      'only uses what you send. Use 0 to send none.',
  },
  generator: (block, javascript) => {
    const count = javascript.valueToCode(block, 'MESSAGES', Order.NONE) || '0';
    return `includeHistory(${count});\n`;
  },
};

// ---------------------------------------------------------------------------
// 3. Text checks (Text category).
// `contains` is PROPOSED: the rule option for routing typed text, next to
// `ask AI with answer choices` (the AI option). Students compare where a rule
// works and where AI is needed (Lesson 7, project Jobs 2-3).
// `first sentence of` and `characters ... of` are PARKED: no lesson or project
// step uses them.
// ---------------------------------------------------------------------------

export const TEXT_CONTAINS_BLOCK_TYPE = 'spritelab2_textContains';

export const textContains: LabBlock = {
  definition: {
    type: TEXT_CONTAINS_BLOCK_TYPE,
    message0: '%1 contains %2',
    args0: [
      {type: 'input_value', name: 'TEXT', check: 'String'},
      {type: 'input_value', name: 'PART', check: 'String'},
    ],
    inputsInline: true,
    output: 'Boolean',
    style: BlockStyles.TEXT,
    tooltip:
      'Gives true if the text has this text in it, exactly as typed. ' +
      'Capital letters matter.',
  },
  generator: (block, javascript) => {
    const text = javascript.valueToCode(block, 'TEXT', Order.COMMA) || "''";
    const part = javascript.valueToCode(block, 'PART', Order.COMMA) || "''";
    return [`textContains(${text}, ${part})`, Order.FUNCTION_CALL];
  },
};

export const FIRST_SENTENCE_BLOCK_TYPE = 'spritelab2_firstSentence';

export const firstSentence: LabBlock = {
  definition: {
    type: FIRST_SENTENCE_BLOCK_TYPE,
    message0: 'first sentence of %1',
    args0: [{type: 'input_value', name: 'TEXT', check: 'String'}],
    output: 'String',
    style: BlockStyles.TEXT,
    tooltip: 'Gives the first sentence of the text.',
  },
  generator: (block, javascript) => {
    const text = javascript.valueToCode(block, 'TEXT', Order.NONE) || "''";
    return [`firstSentence(${text})`, Order.FUNCTION_CALL];
  },
};

export const TEXT_CHARACTERS_BLOCK_TYPE = 'spritelab2_textCharacters';

export const textCharacters: LabBlock = {
  definition: {
    type: TEXT_CHARACTERS_BLOCK_TYPE,
    message0: 'characters %1 to %2 of %3',
    args0: [
      {type: 'input_value', name: 'FROM', check: 'Number'},
      {type: 'input_value', name: 'TO', check: 'Number'},
      {type: 'input_value', name: 'TEXT', check: 'String'},
    ],
    inputsInline: true,
    output: 'String',
    style: BlockStyles.TEXT,
    tooltip:
      'Gives part of the text. 1 to 150 gives the first 150 characters.',
  },
  generator: (block, javascript) => {
    const from = javascript.valueToCode(block, 'FROM', Order.COMMA) || '1';
    const to = javascript.valueToCode(block, 'TO', Order.COMMA) || '1';
    const text = javascript.valueToCode(block, 'TEXT', Order.COMMA) || "''";
    return [`textCharacters(${from}, ${to}, ${text})`, Order.FUNCTION_CALL];
  },
};

export const PROMPT_LAYER_BLOCKS: LabBlock[] = [
  setPersona,
  addContext,
  setOutputFormat,
  addConstraint,
  turnOnMemory,
  sayAiAnswer,
  textContains,
];

export const PARKED_BLOCKS: LabBlock[] = [
  addToHistory,
  includeHistory,
  firstSentence,
  textCharacters,
];

/** Toolbox entries with empty text and number blocks in each slot, like the
    existing AI blocks. */
export const PROMPT_LAYER_TOOLBOX = {
  AI: [
    {kind: 'block', type: SET_PERSONA_BLOCK_TYPE, inputs: {PERSONA: textShadow()}},
    {kind: 'block', type: ADD_CONTEXT_BLOCK_TYPE},
    {kind: 'block', type: SET_OUTPUT_FORMAT_BLOCK_TYPE, inputs: {FORMAT: textShadow()}},
    {kind: 'block', type: ADD_CONSTRAINT_BLOCK_TYPE, inputs: {RULE: textShadow()}},
    {kind: 'block', type: TURN_ON_MEMORY_BLOCK_TYPE, inputs: {MESSAGES: numberShadow(6)}},
    {kind: 'block', type: SAY_AI_ANSWER_BLOCK_TYPE, inputs: {PROMPT: textShadow()}},
  ],
  Text: [
    {kind: 'block', type: TEXT_CONTAINS_BLOCK_TYPE, inputs: {PART: textShadow('book')}},
  ],
};

function textShadow(text = '') {
  return {shadow: {type: 'text', fields: {TEXT: text}}};
}

function numberShadow(num: number) {
  return {shadow: {type: 'math_number', fields: {NUM: num}}};
}
