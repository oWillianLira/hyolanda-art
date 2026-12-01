# Project Guidelines

## 1. Project Overview

This project is a modern WordPress development environment focused on building a custom, maintainable, and extensible WordPress theme.

The project combines:

- WordPress
- Gutenberg Block Editor
- PHP
- JavaScript and JSX
- SCSS
- Vite
- Docker
- MySQL
- WP-CLI
- WooCommerce

The primary goal is to explore modern WordPress development practices while maintaining full control over the theme architecture and minimizing unnecessary external dependencies.

Prefer native WordPress solutions whenever possible.

## 2. General Guidelines

- Use English for all code, comments, identifiers, filenames, labels, and project documentation.
- Communicate with the developer in Brazilian Portuguese.
- Follow existing project conventions before introducing new ones.
- Prefer simple, readable, maintainable, and incremental solutions.
- Avoid premature abstractions and unnecessary architectural complexity.
- Do not refactor working code without a concrete technical reason.
- Do not introduce unrelated changes while implementing a specific feature or fixing a bug.
- Preserve backward compatibility whenever possible.
- Avoid adding dependencies when the existing stack can solve the problem.
- Treat the existing implementation as the primary source of truth.
- Verify assumptions against the current codebase before proposing changes.

## 3. Architecture and Responsibilities

Maintain a clear separation of responsibilities:

| Layer       | Responsibility                                      |
| ----------- | --------------------------------------------------- |
| PHP         | WordPress integration and server-side behavior      |
| JSX         | Gutenberg blocks and editor interactions            |
| JavaScript  | Frontend behavior and reusable utilities            |
| SCSS        | Styling and visual presentation                     |
| Vite        | Asset compilation, development server, and HMR      |
| Docker      | Local development environment                       |
| WordPress   | Content management and native platform capabilities |
| WooCommerce | E-commerce functionality                            |

Do not mix responsibilities unnecessarily.

Avoid implementing presentation logic in PHP when CSS can solve the problem.

Avoid implementing editor behavior in PHP when Gutenberg APIs provide an appropriate solution.

Business logic that should survive a theme change should generally belong to a plugin rather than the theme.

## 4. Project Structure

Respect the existing project directory structure.

The custom theme is located at:

`wordpress/wp-content/themes/landing-theme/`

Key theme directories:

- `assets/blocks/` — Custom Gutenberg blocks and block extensions.
- `assets/js/` — JavaScript entry points and frontend behavior.
- `assets/js/utils/` — Reusable JavaScript utilities.
- `assets/scss/` — Global and integration-specific stylesheets.
- `inc/` — PHP integrations and theme infrastructure.
- `dist/` — Generated production assets.

Keep `functions.php` focused on theme initialization, configuration, and loading PHP modules.

Place specialized integrations inside `inc/` instead of unnecessarily increasing the size of `functions.php`.

Preserve existing filenames, directory structures, namespaces, prefixes, and naming conventions.

## 5. Gutenberg Development

### WordPress APIs

Use global WordPress APIs in JSX files.

Examples:

- `wp.blocks`
- `wp.blockEditor`
- `wp.components`
- `wp.element`
- `wp.data`
- `wp.hooks`
- `wp.i18n`

Prefer the existing destructuring pattern:

```jsx
const { registerBlockType } = wp.blocks;
const { RichText, InnerBlocks } = wp.blockEditor;
const { PanelBody } = wp.components;
```

Do not replace global WordPress APIs with imports from `@wordpress/*` packages without explicit approval.

Do not introduce a separate React runtime or bundle another React instance.

Use existing WordPress script dependencies to ensure the required APIs are available.

### Block Organization

Follow the established block structure when applicable:

```text
block-name/
├── block.json
├── index.jsx
├── edit.jsx
├── save.jsx
├── style.scss
└── editor.scss
```

File responsibilities:

- `block.json`: Block metadata, attributes, configuration, and supported features.
- `index.jsx`: Block registration and relevant imports.
- `edit.jsx`: Editor implementation.
- `save.jsx`: Saved markup for static blocks.
- `style.scss`: Shared or frontend block styles.
- `editor.scss`: Editor-specific styles.

Do not create files that are not necessary for the block.

Preserve automatic block discovery and registration.

### Block Naming

- Preserve existing block namespaces.
- Use kebab-case for block names and directories.
- Follow existing parent/child block naming conventions.
- Keep related child blocks within their parent block directory when appropriate.

Example:

```text
benefits/
├── block.json
├── index.jsx
├── edit.jsx
├── save.jsx
└── benefits-item/
```

### Block Implementation

- Prefer native Gutenberg components.
- Use `RichText` for editable formatted content.
- Use `RichText.Content` when serializing rich text in static blocks.
- Use `InnerBlocks` for nested block structures.
- Use `InnerBlocks.Content` to preserve nested content when saving.
- Use `InspectorControls` for block-level sidebar settings.
- Use native media and link controls whenever appropriate.
- Use `theme.json` for supported global design settings.
- Prefer native block supports over custom implementations when they satisfy the requirements.
- Keep block attributes explicit and consistent with `block.json`.
- Provide sensible defaults and placeholders.
- Restrict allowed nested blocks when required.
- Use existing reusable utilities instead of duplicating logic.

### Block Backward Compatibility

Existing saved content must remain valid.

Be particularly careful when modifying:

- Block names and namespaces.
- Attribute names, types, sources, and defaults.
- Static block `save()` output.
- Saved HTML structure.
- Nested block structures.
- CSS classes referenced by existing content.

Changes to saved markup may trigger Gutenberg block validation errors.

When a breaking change is unavoidable, explain the impact and evaluate block deprecations or migrations before implementation.

Do not silently invalidate existing blocks.

### Core Block Extensions

Prefer extending native Gutenberg blocks when their existing functionality is sufficient.

Do not recreate a core block solely to add a small feature.

Use native WordPress hooks and editor extension APIs.

Preserve the original block behavior, accessibility, and supported features.

Keep editor previews consistent with frontend behavior.

## 6. Vite and Asset Management

The project uses a custom Vite integration without a dedicated WordPress Vite plugin.

Preserve the existing Vite architecture.

The current setup includes:

- Multiple entry points.
- Automatic discovery of Gutenberg block entries.
- A dedicated frontend JavaScript entry.
- A dedicated editor entry.
- Integration-specific stylesheet entries.
- Development server integration.
- Hot Module Replacement (HMR).
- Production manifest generation.
- PHP-based asset loading.

### Critical Build Configuration

The following configuration decisions were made after testing and resolving compatibility issues:

```js
react({
  jsxRuntime: 'classic',
});
```

```js
minify: 'terser',
terserOptions: {
  mangle: false,
}
```

Do not change these settings without explicit approval and a clear technical justification.

Previous changes to JSX runtime and minification behavior caused Gutenberg compatibility issues.

### Development and Production

Maintain equivalent asset availability in both environments.

Development:

- Load assets from the Vite development server.
- Preserve HMR behavior where supported.
- Respect the existing Docker-to-host connectivity configuration.

Production:

- Load compiled assets from `dist/`.
- Resolve generated filenames through the Vite manifest.
- Never hardcode generated asset filenames or hashes.

Do not introduce a separate asset-loading strategy when the existing infrastructure can handle the requirement.

When introducing a new entry point, verify both development and production loading.

### Imports and Aliases

Use existing aliases when available.

Example:

```js
import { normalizeUrl } from '@utils/links';
```

Prefer reusable utility modules for shared behavior.

Do not introduce new aliases without a clear need.

### Generated Assets

- Do not manually edit files inside `dist/`.
- Apply changes to source files and regenerate the production build.
- Preserve manifest-based asset resolution.
- Ensure script modules are loaded correctly when required.
- Preserve WordPress script dependency ordering.
- Keep frontend and editor assets properly separated.

## 7. PHP and WordPress Integration

Follow native WordPress conventions and APIs.

Prefer:

- `add_action()`
- `add_filter()`
- `remove_action()`
- `remove_filter()`
- `add_theme_support()`
- `register_block_type()`
- `wp_enqueue_script()`
- `wp_enqueue_style()`

Use the existing project prefix and naming conventions.

Avoid introducing generic global function names that may conflict with WordPress or plugins.

Use appropriate WordPress escaping, sanitization, validation, and permission checks.

When removing registered callbacks, verify their original hook and priority.

Do not modify WordPress core files.

Do not add whitespace before opening PHP tags.

Avoid closing PHP tags in PHP-only files.

## 8. SCSS and Styling

Preserve the existing SCSS organization.

Use:

- Global stylesheets for shared theme styling.
- Block-specific stylesheets for custom Gutenberg blocks.
- Editor-specific stylesheets for editor-only adjustments.
- Integration-specific stylesheets for features such as WooCommerce.

Prefer scoped component styles.

Avoid selectors that unintentionally affect unrelated WordPress components or blocks.

Prefer design tokens and `theme.json` settings when appropriate.

Avoid hardcoding design values already available through existing theme configuration.

### CSS Specificity

Avoid using `!important` as a default solution.

When overriding WordPress or WooCommerce styles:

1. Inspect the existing selector.
2. Check stylesheet loading order.
3. Evaluate CSS specificity.
4. Increase specificity only where necessary.

Prefer predictable and maintainable selectors over specificity escalation.

Do not disable native stylesheets solely to resolve an isolated styling conflict.

### Accessibility and Responsiveness

Preserve semantic HTML and native accessibility behavior.

- Maintain visible keyboard focus states.
- Preserve screen reader content and ARIA attributes.
- Avoid unnecessary interactive wrappers.
- Ensure responsive behavior across viewport sizes.
- Do not replace accessible native controls without a justified reason.

## 9. WooCommerce Integration

WooCommerce is an optional integration.

The theme must continue working when WooCommerce is not installed or activated.

Declare WooCommerce support through:

```php
add_theme_support('woocommerce');
```

Keep WooCommerce-specific PHP integration inside:

`inc/woocommerce.php`

Keep WooCommerce-specific styling inside:

`assets/scss/woocommerce.scss`

Preserve the dedicated Vite entry and existing asset-loading infrastructure.

### Customization Strategy

Prefer customization in the following order:

1. Native WooCommerce configuration.
2. Actions and filters.
3. Scoped CSS and SCSS.
4. Template overrides when structurally necessary.
5. Custom plugins for independent business functionality.

Do not copy WooCommerce templates into the theme without a concrete requirement.

Do not modify WooCommerce plugin files directly.

When a template override is necessary, preserve its functionality and document the maintenance implications.

### Hooks and Markup

Use WooCommerce hooks and filters to modify existing functionality whenever possible.

Prefer adding classes to existing elements instead of introducing unnecessary wrappers.

Preserve valid HTML and avoid interfering with native link boundaries.

Preserve existing WooCommerce classes and attributes required for:

- AJAX add-to-cart behavior.
- Product links.
- Cart functionality.
- Accessibility.
- Notices.
- Product states.

### Asset Loading

Load custom WooCommerce assets only where required.

Maintain equivalent conditional loading in development and production.

Guard WooCommerce-specific function calls when the plugin may be inactive.

Remember that `is_woocommerce()` does not cover every WooCommerce-related page.

When necessary, account for:

- `is_woocommerce()`
- `is_cart()`
- `is_checkout()`
- `is_account_page()`

Also consider pages containing WooCommerce blocks or shortcodes when expanding the asset-loading strategy.

Preserve native WooCommerce styles unless there is a clear reason to replace them.

Do not globally dequeue WooCommerce styles or scripts without evaluating their impact.

### Functional Compatibility

When modifying WooCommerce-related infrastructure, consider:

- Shop and product archives.
- Single product pages.
- Product variations.
- Add-to-cart behavior.
- Cart updates and removal.
- Checkout.
- My Account.
- WooCommerce notices.
- Responsive layouts.
- Block-based cart and checkout compatibility.

Do not assume that successful Shop rendering guarantees full WooCommerce compatibility.

## 10. Internationalization and Multilingual Readiness

The project must remain compatible with future internationalization and multilingual requirements.

- Use English as the default source language.
- Prefer native WordPress internationalization APIs.
- Follow the existing theme text domain.
- Avoid introducing multiple text domains unnecessarily.
- Make user-facing interface strings translatable where appropriate.
- Do not translate code identifiers, attribute names, or CSS classes.
- Avoid hardcoding locale-specific currency, date, or number formats.
- Preserve compatibility with future multilingual solutions.
- Do not introduce a multilingual plugin without explicit approval.

Distinguish between interface translations and multilingual content management.

## 11. Docker and Local Development

Preserve the existing Docker-based development environment.

The environment includes WordPress, MySQL, and WP-CLI.

The established development configuration uses:

- WordPress frontend on port `8080`.
- MySQL on port `3306`.
- Vite development server on port `5173`.
- `host.docker.internal` for container-to-host connectivity.
- A Windows-based development environment.

Do not change container definitions, ports, volumes, database settings, or runtime versions without explicit approval.

Avoid destructive Docker or database operations.

Prefer the existing Docker Compose and WP-CLI workflows.

Do not expose credentials or commit sensitive environment configuration.

## 12. Git and Dependencies

Version project-owned source code and configuration.

Do not manually modify or commit unnecessary third-party dependency files.

Respect the existing `.gitignore` rules.

External dependencies and generated resources may include:

- `node_modules/`
- `wordpress/wp-content/plugins/woocommerce/`
- `wordpress/wp-content/languages/`

Do not confuse WordPress-managed translation downloads with translation source files owned by the custom theme.

Preserve dependency lockfiles.

Do not install, remove, or upgrade dependencies without a concrete requirement.

Do not change dependency versions as an incidental part of an unrelated task.

## 13. Development Workflow

Before making changes:

1. Inspect the relevant files.
2. Understand the existing implementation.
3. Identify the smallest appropriate change.
4. Evaluate possible side effects.
5. Explain proposed changes when shared infrastructure is involved.

During implementation:

- Modify only relevant files.
- Preserve existing functionality.
- Follow established naming and formatting conventions.
- Reuse existing components and utilities.
- Avoid speculative fixes.
- Avoid unrelated cleanup or formatting changes.
- Prefer one controlled change at a time when debugging.

After implementation:

- Summarize the changes.
- List affected files.
- Explain relevant architectural decisions.
- Identify potential compatibility issues.
- Provide clear validation steps.
- Report tests actually performed.
- Clearly identify any tests that could not be performed.

Do not claim a change has been validated if it has not been tested.

## 14. Validation Checklist

Depending on the scope of the change, verify:

- Production build completes successfully.
- Development assets load correctly.
- HMR continues working where applicable.
- WordPress frontend renders correctly.
- Gutenberg editor loads without errors.
- Existing blocks remain registered.
- Existing saved blocks remain valid.
- Block attributes persist after saving and reloading.
- Editor and frontend styles remain consistent.
- Browser console contains no newly introduced errors.
- PHP execution contains no newly introduced errors.
- WooCommerce functionality remains intact when affected.

Run the relevant existing commands:

```bash
npm run dev
npm run build
```

Do not introduce a new testing framework without explicit approval.

## 15. Changes Requiring Explicit Approval

Request approval before:

- Changing the Vite architecture or build configuration.
- Changing the React JSX runtime.
- Changing the minification strategy.
- Replacing global WordPress APIs with package imports.
- Introducing a new framework or major dependency.
- Changing Docker infrastructure.
- Changing WordPress or database versions.
- Renaming existing block namespaces.
- Breaking existing saved Gutenberg content.
- Restructuring shared project directories.
- Replacing native WordPress or WooCommerce functionality.
- Introducing a new asset-loading strategy.
- Performing broad architectural refactoring.
- Disabling native WooCommerce assets globally.
- Performing destructive filesystem or database operations.

For ordinary changes within the established architecture, proceed without unnecessary confirmation.

## 16. Collaboration and Communication

The developer is using this project to study modern WordPress development.

When explaining an implementation:

- Explain what is changing and why.
- Explain relevant WordPress and Gutenberg concepts.
- Prefer practical examples over unnecessary theory.
- Keep explanations proportional to the complexity of the task.
- Distinguish required changes from optional improvements.
- Do not propose architectural changes solely based on personal preferences.
- Do not repeatedly revisit previously validated decisions without new technical evidence.
- Continue from the current project state rather than restarting established workflows.

When multiple approaches are possible, prefer the approach most consistent with the existing architecture.

If the current implementation conflicts with these guidelines, identify the conflict instead of silently restructuring the project.

## 17. Core Engineering Principles

- Simplicity over unnecessary abstraction.
- Native WordPress APIs over unnecessary dependencies.
- Incremental improvements over broad rewrites.
- Compatibility over cosmetic refactoring.
- Hooks and filters over unnecessary template overrides.
- Semantic HTML over unnecessary markup.
- Scoped styling over global overrides.
- Evidence-based debugging over speculative changes.
- Explicit architectural decisions over implicit assumptions.
- Maintainability over short-term convenience.

The goal is not to reinvent WordPress, but to build a modern custom theme that integrates cleanly with its ecosystem.
