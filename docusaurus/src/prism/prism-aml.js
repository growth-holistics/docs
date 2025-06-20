// Prism language definition for AML (Holistics As-code Modeling Language)
// https://prismjs.com/

module.exports = function (Prism) {
  /* ------------------------------------------------------------------
   * 1. Keyword & literal lists
   * ------------------------------------------------------------------*/
  // Language‑level keywords (remain keywords, NOT class names)
  var KEYWORDS = [
    // Core lowercase / snake‑case DSL words
    'dimension', 'metric', 'group', 'view', 'block',
    'relationship', 'relationships', 'extend',
    'interaction', 'interactions', 'settings',
    // Monaco‑side keywords retained for completeness (all TitleCase)
    'Type', 'Func', 'Trait', 'Impl', 'const',
    'import', 'use', 'if', 'else'
  ];

  // Words like Model, Dataset, PartialDataset should be treated as class‑names,
  // so they are *intentionally* NOT in the KEYWORDS list above.

  var BUILTIN_TYPES  = ['Any', 'Boolean', 'Number', 'String', 'Null'];
  var BUILTIN_VALUES = ['true', 'false', 'null'];

  function makeWordPattern(words) {
    return new RegExp('\\b(?:' + words.join('|') + ')\\b');
  }

  /* Pre‑compile keyword regex once for reuse */
  var keywordPattern      = makeWordPattern(KEYWORDS);
  var builtinTypePattern  = makeWordPattern(BUILTIN_TYPES);
  var builtinValuePattern = makeWordPattern(BUILTIN_VALUES);

  /* ------------------------------------------------------------------
   * 2. Grammar definition
   * ------------------------------------------------------------------*/
  Prism.languages.aml = {
    /* ---------- comments ------------------------------------------------*/
    'comment': /\/\/[^\n\r]*/,
    'block-comment': {
      pattern: /\/\*[\s\S]*?\*\//,
      greedy: true,
      alias: 'comment'
    },

    /* ---------- heredoc -------------------------------------------------*/
    // Matches “@sql … ;;”  or “@~md … ;;” etc. Terminator may be inline.
    'heredoc': {
      pattern: /@[~]?\w+(?:\s|\n)*?[\s\S]*?;;/,
      greedy: true,
      alias: 'string'
    },

    /* ---------- strings -------------------------------------------------*/
    'string': [
      { pattern: /'''[\s\S]*?'''/, greedy: true },              // triple
      { pattern: /"(?:\\.|[^"])*"/, greedy: true },           // double
      { pattern: /'(?:\\.|[^'\\])*'/, greedy: true }            // single
    ],

    /* ---------- decorators ---------------------------------------------*/
    'decorator': {
      pattern: /@[a-zA-Z_]\w*(?=\s*\()/,
      alias: 'atrule'
    },

    /* ---------- attributes (key: value) --------------------------------*/
    'attr-name': {
      pattern: /\b\w+(?=\s*:)/,
      alias: 'property'
    },

    /* ---------- functions ----------------------------------------------*/
    // e.g. pos(…), relationship(…)
    'function': {
      pattern: /\b[a-z_]\w*(?=\s*\()/,
      greedy: false
    },

    /* ---------- primitives & literals ----------------------------------*/
    // Query pipeline operator ("users | group(...)")
    'pipe': {
      pattern: /\|/,
      alias: 'operator'
    },
    'keyword':      keywordPattern,
    'builtin-type': builtinTypePattern,
    'builtin':      builtinValuePattern,

    'number': /\b0[xX][\da-fA-F]+|\b0[bB][01]+|\b0[oO]?[0-7]+|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/,

    'operator': /[+\-*/]|<=?|>=?|==?|!=?|\|/,

    'punctuation': /[{}()[\];,.]/,

    /* ---------- identifiers --------------------------------------------*/
    'class-name': {
      // Any TitleCase word *excluding* the KEYWORDS list.
      pattern: new RegExp('\\b(?!(?:' + KEYWORDS.join('|') + ')\\b)[A-Z]\\w*\\b'),
      greedy: true
    },
    'identifier': /\b[a-z_]\w*\b/
  };

};