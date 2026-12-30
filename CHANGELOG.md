# @chanyuxi/eslint-waltz

## 1.6.1

### Patch Changes

- Fix a module loading error when initializing import rules on Node.js 20.19.0.

## 1.6.0

### Minor Changes

- Add YAML linting via eslint-plugin-yml with recommended rules enabled by default.

### Patch Changes

- Tighten default stylistic rules for object layout, statement spacing and JSX props.
- Upgrade lint plugins and tooling dependencies to their latest compatible versions.
- Keep YAML dependencies external in the build and generate types for YAML rule overrides.

## 1.5.1

### Patch Changes

- Update some default styles.

## 1.5.0

### Minor Changes

- Replace the CLI with interactive `init` and `version` commands.

### Patch Changes

- Fix Windows package-manager spawning during CLI initialization.
- Refine the README with a concise setup and configuration guide.

## 1.4.0

### Minor Changes

- Add the `globalIgnores` option for ESLint global ignore patterns.

## 1.3.2

### Patch Changes

- Expand Tailwind CSS and Stylistic recommended rules explicitly.

## 1.3.1

### Patch Changes

- Avoid running the build twice during release.
- Align import sorting and improve public types and peer loader safety.

## 1.3.0

### Minor Changes

- Improve TypeScript scopes, React parser support, import defaults, peer errors, and declaration output.

## 1.2.0

### Minor Changes

- Add optional Vitest ESLint rules and migrate the project test suite to Vitest.

### Patch Changes

- Align type documentation and changelog wording with the current configuration behavior.
- Simplify the README to focus on installation and basic configuration.
- Bundle the runtime dependencies required by the always-enabled JavaScript and stylistic configurations.

## 1.1.1

### Changed

- Use `recommended-alphabetical` as the default Perfectionist preset.
- Remove commit hashes from generated changelog entries.

## 1.1.0

### Changed

- Enable `recommended-alphabetical` by default. Bug prevents it from taking effect; migrate to v1.1.1.

## 1.0.0

### Added

- Add Tailwind CSS support.

### Changed

- Migrate to ESLint 10 and replace `eslint-plugin-import` with `eslint-plugin-import-x`.
- Replace the deprecated JSX prop sorting rule with Perfectionist.

## 0.1.1

### Changed

- Enable the `imports` configuration by default.

## 0.1.0

### Added

- Add the `eslint-waltz sync-vscode` CLI command.

## 0.0.0

### Changed

- Improve feature option handling, file scoping, and the release workflow.
