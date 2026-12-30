import type { LinterConfig, YmlOptions } from '../types'

import { YAML_FILES } from '../constants'
import { resolveFiles } from '../internal/files'
import { importYmlParser, importYmlPlugin } from '../packages'

export default async function ymlConfig(
  options: YmlOptions = {},
): Promise<LinterConfig[]> {
  const [ymlPlugin, ymlParser] = await Promise.all([
    importYmlPlugin(),
    importYmlParser(),
  ] as const)
  const files = resolveFiles(options.files, [YAML_FILES])
  const recommendedConfigs = ymlPlugin.configs?.['flat/recommended']
  const recommendedRules = Object.assign(
    {},
    ...(Array.isArray(recommendedConfigs)
      ? recommendedConfigs
      : [recommendedConfigs])
      .filter(config => config !== undefined)
      .map(config => config.rules ?? {}),
  )

  return [
    {
      files,
      languageOptions: {
        parser: ymlParser,
      },
      name: 'waltz/yml/setup',
      plugins: {
        yml: ymlPlugin,
      },
    },
    {
      files,
      name: 'waltz/yml/rules',
      rules: {
        ...recommendedRules,
        ...options.overrides,
      },
    },
  ]
}
