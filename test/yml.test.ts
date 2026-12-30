import { ESLint } from 'eslint'
import { expect, expectTypeOf, test } from 'vitest'

import waltz, { type YmlOptions } from '../src'

import { configByName, ruleSeverity } from './helpers'

test('YAML overrides accept a numeric indentation width', async () => {
  type IndentRule = NonNullable<YmlOptions['overrides']>['yml/indent']

  expectTypeOf<['error', 'two']>().not.toExtend<IndentRule>()

  const eslint = new ESLint({
    overrideConfig: await waltz({
      yml: { overrides: { 'yml/indent': ['error', 4] } },
    }),
    overrideConfigFile: true,
  })
  const [result] = await eslint.lintText('root:\n  child: true\n', {
    filePath: 'config.yaml',
  })

  expect(result.messages).toMatchObject([{ ruleId: 'yml/indent', severity: 2 }])
})

test('yml can be disabled and configured', async () => {
  const defaults = await waltz()

  expect(configByName(defaults, 'waltz/yml/setup')).toBeDefined()
  expect(
    configByName(defaults, 'waltz/yml/rules')?.rules?.['yml/no-empty-key'],
  ).toBeDefined()

  const disabled = await waltz({ yml: false })

  expect(configByName(disabled, 'waltz/yml/setup')).toBeUndefined()

  const configured = await waltz({
    yml: {
      files: ['config/**/*.yaml'],
      overrides: {
        'yml/no-empty-key': 'off',
      },
    },
  })
  const ymlRules = configByName(configured, 'waltz/yml/rules')

  expect(ymlRules?.files).toEqual(['config/**/*.yaml'])
  expect(ruleSeverity(ymlRules?.rules?.['yml/no-empty-key'])).toBe('off')
  expect(ruleSeverity(ymlRules?.rules?.['yml/no-tab-indent'])).toBe('error')
})
