# 1710 UI

Premium Angular-first design system foundation for cinematic dashboards, graph interfaces, tactical visualizations, and future-facing SaaS products.

## Stack

- Angular 21 standalone components
- Nx 22 monorepo
- TypeScript
- SCSS
- Storybook for UI primitives
- CSS-variable design tokens

## Projects

- `apps/playground`: immersive dashboard shell and graph workspace placeholder.
- `apps/docs`: lightweight documentation surface for the system foundation.
- `libs/ui`: visual primitives: `GlassPanel`, `FloatingCard`, `AuroraBackground`, `InspectorPanel`.
- `libs/tokens`: shared CSS token source.
- `libs/motion`: subtle reusable motion classes and motion naming contracts.
- `libs/graph`: architecture-only graph placeholder for future Jano integration.
- `libs/icons`: reserved icon contract surface.

## Commands

```sh
npm run dev
npm run docs
npm run storybook
npm run build
npm run build:storybook
npm run lint
```

## Graph Boundary

The graph library intentionally contains only contracts, empty shell components, and signal-backed state services. Rendering, SVG pan/zoom, graph algorithms, layout engines, and Jano-specific behavior should be added later behind this boundary.

## Token Strategy

Tokens live as CSS variables in `libs/tokens/src/lib/styles/tokens.scss`. Angular apps consume them through SCSS today. A future React package can consume the same token file directly or generate platform-specific exports from the same source without coupling to Angular components.
