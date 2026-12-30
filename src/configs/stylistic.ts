import type { LinterConfig, StylisticOptions } from '../types'

import {
  getScriptFiles,
  resolveFiles,
  type ScriptScope,
} from '../internal/files'
import { importStylisticPlugin } from '../packages'

// Allow compact small objects while keeping larger or already-multiline ones one property per line.
const objectLayout = { consistent: true, minProperties: 6, multiline: true }

export default async function stylisticConfig(
  options: StylisticOptions = {},
  scriptScope: ScriptScope,
): Promise<LinterConfig[]> {
  const eslintStylistic = await importStylisticPlugin()
  const ruleFiles = resolveFiles(
    options.files,
    getScriptFiles(scriptScope),
  )

  return [
    {
      files: ruleFiles,
      name: 'waltz/stylistic/setup',
      plugins: {
        '@stylistic': eslintStylistic,
      },
    },
    {
      files: ruleFiles,
      name: 'waltz/stylistic/rules',
      rules: {
        '@stylistic/array-bracket-spacing': ['error', 'never'],
        '@stylistic/arrow-parens': [
          'error',
          'as-needed',
          { requireForBlockBody: true },
        ],
        '@stylistic/arrow-spacing': [
          'error',
          { after: true, before: true },
        ],
        '@stylistic/block-spacing': ['error', 'always'],
        '@stylistic/brace-style': [
          'error',
          'stroustrup',
          { allowSingleLine: true },
        ],
        '@stylistic/comma-dangle': ['error', 'always-multiline'],
        '@stylistic/comma-spacing': [
          'error',
          { after: true, before: false },
        ],
        '@stylistic/comma-style': ['error', 'last'],
        '@stylistic/computed-property-spacing': [
          'error',
          'never',
          { enforceForClassMembers: true },
        ],
        '@stylistic/dot-location': ['error', 'property'],
        '@stylistic/eol-last': 'error',
        '@stylistic/generator-star-spacing': [
          'error',
          { after: true, before: false },
        ],
        '@stylistic/indent': [
          'error',
          2,
          {
            ArrayExpression: 1,
            CallExpression: { arguments: 1 },
            flatTernaryExpressions: false,
            FunctionDeclaration: {
              body: 1,
              parameters: 1,
              returnType: 1,
            },
            FunctionExpression: {
              body: 1,
              parameters: 1,
              returnType: 1,
            },
            ignoreComments: false,
            ignoredNodes: ['TSUnionType', 'TSIntersectionType'],
            ImportDeclaration: 1,
            MemberExpression: 1,
            ObjectExpression: 1,
            offsetTernaryExpressions: true,
            outerIIFEBody: 1,
            SwitchCase: 1,
            tabLength: 2,
            VariableDeclarator: 1,
          },
        ],
        '@stylistic/indent-binary-ops': ['error', 2],
        '@stylistic/jsx-closing-bracket-location': 'error',
        '@stylistic/jsx-closing-tag-location': 'error',
        '@stylistic/jsx-curly-brace-presence': [
          'error',
          { propElementValues: 'always' },
        ],
        '@stylistic/jsx-curly-newline': 'error',
        '@stylistic/jsx-curly-spacing': ['error', 'never'],
        '@stylistic/jsx-equals-spacing': 'error',
        // My style is to place each attribute in JSX on its own line, which makes it easier to read.
        '@stylistic/jsx-first-prop-new-line': ['error', 'multiprop'],
        '@stylistic/jsx-function-call-newline': ['error', 'always'],
        '@stylistic/jsx-indent-props': ['error', 2],
        '@stylistic/jsx-max-props-per-line': [
          'error',
          { maximum: 1, when: 'always' },
        ],
        '@stylistic/jsx-one-expression-per-line': [
          'error',
          { allow: 'single-child' },
        ],
        '@stylistic/jsx-quotes': 'error',
        '@stylistic/jsx-tag-spacing': [
          'error',
          {
            afterOpening: 'never',
            beforeClosing: 'never',
            beforeSelfClosing: 'always',
            closingSlash: 'never',
          },
        ],
        '@stylistic/jsx-wrap-multilines': [
          'error',
          {
            arrow: 'parens-new-line',
            assignment: 'parens-new-line',
            condition: 'parens-new-line',
            declaration: 'parens-new-line',
            logical: 'parens-new-line',
            prop: 'parens-new-line',
            propertyValue: 'parens-new-line',
            return: 'parens-new-line',
          },
        ],
        '@stylistic/key-spacing': [
          'error',
          { afterColon: true, beforeColon: false },
        ],
        '@stylistic/keyword-spacing': [
          'error',
          { after: true, before: true },
        ],
        '@stylistic/lines-between-class-members': [
          'error',
          'always',
          { exceptAfterSingleLine: true },
        ],
        '@stylistic/max-statements-per-line': ['error', { max: 1 }],
        '@stylistic/member-delimiter-style': [
          'error',
          {
            multiline: {
              delimiter: 'none',
              requireLast: false,
            },
            multilineDetection: 'brackets',
            overrides: {
              interface: {
                multiline: {
                  delimiter: 'none',
                  requireLast: false,
                },
              },
            },
            singleline: { delimiter: 'comma' },
          },
        ],
        '@stylistic/multiline-ternary': ['error', 'always-multiline'],
        '@stylistic/new-parens': 'error',
        '@stylistic/no-extra-parens': ['error', 'functions'],
        '@stylistic/no-floating-decimal': 'error',
        '@stylistic/no-mixed-operators': [
          'error',
          {
            allowSamePrecedence: true,
            groups: [
              ['==', '!=', '===', '!==', '>', '>=', '<', '<='],
              ['&&', '||'],
              ['in', 'instanceof'],
            ],
          },
        ],
        '@stylistic/no-mixed-spaces-and-tabs': 'error',
        '@stylistic/no-multi-spaces': 'error',
        '@stylistic/no-multiple-empty-lines': [
          'error',
          { max: 1, maxBOF: 0, maxEOF: 0 },
        ],
        '@stylistic/no-tabs': 'error',
        '@stylistic/no-trailing-spaces': 'error',
        '@stylistic/no-whitespace-before-property': 'error',

        // Rule of thumb
        '@stylistic/object-curly-newline': [
          'error',
          {
            ObjectExpression: objectLayout,
            ObjectPattern: objectLayout,
          },
        ],
        '@stylistic/object-curly-spacing': ['error', 'always'],
        '@stylistic/operator-linebreak': ['error', 'before'],
        '@stylistic/padded-blocks': [
          'error',
          { blocks: 'never', classes: 'never', switches: 'never' },
        ],

        // Rule of thumb
        '@stylistic/padding-line-between-statements': [
          'error',
          { blankLine: 'always', next: '*', prev: ['const', 'let', 'var'] },
          {
            blankLine: 'any',
            next: ['const', 'let', 'var'],
            prev: ['const', 'let', 'var'],
          },
          { blankLine: 'always', next: 'return', prev: '*' },
          { blankLine: 'always', next: '*', prev: 'multiline-expression' },
          {
            blankLine: 'always',
            next: ['for', 'if', 'switch', 'try', 'while', 'function'],
            prev: '*',
          },
        ],
        '@stylistic/quote-props': ['error', 'consistent-as-needed'],
        '@stylistic/quotes': [
          'error',
          'single',
          { allowTemplateLiterals: 'always', avoidEscape: false },
        ],
        '@stylistic/rest-spread-spacing': ['error', 'never'],
        '@stylistic/semi': ['error', 'never'],

        '@stylistic/semi-spacing': [
          'error',
          { after: true, before: false },
        ],
        '@stylistic/space-before-blocks': ['error', 'always'],
        '@stylistic/space-before-function-paren': [
          'error',
          { anonymous: 'always', asyncArrow: 'always', named: 'never' },
        ],
        '@stylistic/space-in-parens': ['error', 'never'],
        '@stylistic/space-infix-ops': 'error',
        '@stylistic/space-unary-ops': [
          'error',
          { nonwords: false, words: true },
        ],
        '@stylistic/spaced-comment': [
          'error',
          'always',
          {
            block: {
              balanced: true,
              exceptions: ['*'],
              markers: ['!'],
            },
            line: {
              exceptions: ['/', '#'],
              markers: ['/'],
            },
          },
        ],
        '@stylistic/template-curly-spacing': 'error',
        '@stylistic/template-tag-spacing': ['error', 'never'],
        '@stylistic/type-annotation-spacing': ['error', {}],
        '@stylistic/type-generic-spacing': 'error',
        '@stylistic/type-named-tuple-spacing': 'error',
        '@stylistic/wrap-iife': [
          'error',
          'any',
          { functionPrototypeMethods: true },
        ],
        '@stylistic/yield-star-spacing': [
          'error',
          { after: true, before: false },
        ],

        ...options.overrides,
      },
    },
  ]
}
