# Always use shadcn-vue

First-party UI must be built with shadcn-vue primitives and Tailwind utility classes. Do not write custom markup, bespoke HTML elements, or hand-rolled components when a shadcn-vue primitive covers the need (buttons, dialogs, forms, tables, tooltips, etc.).

- No `<style>` blocks, `@apply`, or `:deep()` overrides to patch shadcn internals; customize via supported `class` props, composition, or wrappers.
- Consult the shadcn-vue MCP before adding or substantially changing UI; follow its primitives and examples instead of improvising.
- If a needed pattern is not in shadcn-vue, compose existing primitives or add a thin first-party wrapper in a namespaced folder — still no custom markup.
- Do not deviate from established shadcn-vue usage patterns already present in the codebase; match them rather than introducing alternative approaches.
