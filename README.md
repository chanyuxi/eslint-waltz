<p align="center">
  <img src="./assets/images/github_banner_image.png" alt="@chanyuxi/eslint-waltz" width="100%" />
</p>

# @chanyuxi/eslint-waltz

Features: `Minimalist`, `convenient`, `universal`, `extensive`

Less configuration, more consistent code. Every preset reflects my own best practices.

## `js`

ESLint's recommended JavaScript rules are always on. Add browser globals so ESLint recognizes `window` and `document`.

```ts
// eslint.config.ts
import waltz from '@chanyuxi/eslint-waltz'

export default waltz({ js: { globals: ['browser'] } })
```

## `ts`

Set `ts: true` to enable the recommended TypeScript rules, or use `files` to limit them to specific paths.

```ts
export default waltz({
  ts: { files: ['src/**/*.{ts,tsx}'] },
})
```

## `stylistic`

Style rules are always on. Use `overrides` to raise the default limit of one JSX prop per line to two.
In most cases, however, you simply need to set it to `true`; it will work perfectly and aligns with my best practices.

```ts
export default waltz({
  react: true,
  stylistic: {
    overrides: {
      '@stylistic/jsx-max-props-per-line': ['error', { maximum: 2 }],
    },
  },
})
```

## `imports`

Waltz checks imports and exports by default. Enable `imports/named` to check that each named import exists in the source module.

```ts
export default waltz({
  imports: { overrides: { 'imports/named': 'error' } },
})
```

## `perfectionist`

Waltz sorts alphabetically by default. Switch to natural sorting to put `item2` before `item10`.

```ts
export default waltz({
  perfectionist: { preset: 'recommended-natural' },
})
```

## `json`

Waltz checks JSON, JSON5 and JSONC by default. Turn off `jsonc/no-comments` to allow comments.

```ts
export default waltz({
  json: { overrides: { 'jsonc/no-comments': 'off' } },
})
```

## `yml`

Waltz checks `.yml` and `.yaml` files by default. Install `eslint-plugin-yml` and `yaml-eslint-parser`, or set `yml: false` to skip YAML.

```ts
export default waltz({
  yml: { overrides: { 'yml/no-empty-key': 'warn' } },
})
```

## `react`

Enable React rules for components, hooks and JSX. Pair `react` with `ts` to include TSX files.

```ts
export default waltz({ react: true, ts: true })
```

## `tailwindcss`

Point `cssConfigPath` to the stylesheet that imports Tailwind CSS v4 to check class order and detect conflicting classes.

```ts
export default waltz({
  tailwindcss: {
    settings: {
      tailwindcss: { cssConfigPath: './src/styles.css' },
    },
  },
})
```

## `vitest`

Enable Vitest globals and recommended rules for `*.test.*` and `*.spec.*` files. Add `ts: true` for TypeScript tests.

```ts
export default waltz({ vitest: true })
```

## `gitignore`

Set `gitignore: true` to honor `.gitignore`. Use `strict: false` if the file may be missing.

```ts
export default waltz({ gitignore: { strict: false } })
```

## `globalIgnores`

Exclude matching files and directories from all ESLint checks.

```ts
export default waltz({ globalIgnores: ['dist/**', 'generated/**'] })
```
