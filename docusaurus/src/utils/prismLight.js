/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

const {themes} = require('prism-react-renderer');
const vs = themes.vsLight;

const baseTheme = vs;

module.exports = {
  ...baseTheme,
  plain: {
    ...baseTheme.plain,
  },
  styles: [
    ...baseTheme.styles,
    {
      types: ['title'],
      style: {
        color: '#0550AE',
        fontWeight: 'bold',
      },
    },
    {
      types: ['punctuation', 'constant'],
      style: {
        color: '#000000',
      },
    },
    {
      types: ['parameter'],
      style: {
        color: '#0070c1',
      },
    },
    {
      types: ['boolean', 'rule', 'color', 'number'],
      style: {
        color: '#005CC5',
      },
    },
    {
      types: ['atrule', 'tag'],
      style: {
        color: '#22863A',
      },
    },
    {
      types: ['script'],
      style: {
        color: '#24292E',
      },
    },
    {
      types: ['operator', 'unit', 'rule'],
      style: {
        color: '#D73A49',
      },
    },
    {
      types: ['font-matter', 'string', 'attr-value'],
      style: {
        color: '#bf0e08',
      },
    },
    {
      types: ['class-name', 'maybe-class-name'],
      style: {
        color: '#008080',
      },
    },
    {
      types: ['attr-name'],
      style: {
        color: '#0550AE',
      },
    },
    {
      types: ['keyword'],
      style: {
        color: '#864f18',
      },
    },
    {
      types: ['function'],
      style: {
        color: '#795e26',
      },
    },
    {
      types: ['selector'],
      style: {
        color: '#6F42C1',
      },
    },
    {
      types: ['variable'],
      style: {
        color: '#001080',
      },
    },
    {
      types: ['comment'],
      style: {
        color: '#6B6B6B',
      },
    },
  ],
};
