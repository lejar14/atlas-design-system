# @asyst/atlas

## 0.3.0

### Minor Changes

- 8b627d3: Smaller install: lucide-react is no longer a dependency (~48 MB less in node_modules) and dist ships without source maps. The icons Atlas draws itself are inlined.

  Breaking: the `LucideIcon` type in prop signatures is now `AtlasIcon` (exported). Icon props still accept lucide-react icons; apps that pass them must install `lucide-react` themselves.

## 0.2.0

### Minor Changes

- 5851ffa: First release as an npm package: all Atlas components, `tokens.css` (primitives, semantic tokens and dark theme), typed design tokens via `@asyst/atlas/tokens`, and a generated `llms.txt`. `Breadcrumbs` no longer depends on Next.js — pass `linkComponent={Link}` for client-side routing.
