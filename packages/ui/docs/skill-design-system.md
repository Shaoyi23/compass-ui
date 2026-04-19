# Skill: MUI-based Design System

## 1. Purpose

This project builds a reusable, scalable component library based on MUI for enterprise applications.

The goal is to provide:
- modern, clean, and consistent UI
- stable and predictable component APIs
- centralized styling through tokens and theme
- high reusability across multiple products

---

## 2. Scope

### What this project does
- wraps MUI components into business-ready primitives
- defines a consistent design system (tokens + theme)
- provides reusable UI building blocks (Button, Form, Modal, Table)
- ensures accessibility and good default UX

### What this project does NOT do
- does NOT rewrite MUI from scratch
- does NOT build page-level business components
- does NOT include product-specific logic
- does NOT allow direct usage of raw MUI in shared UI layer

---

## 3. Layering Architecture

The project must strictly follow 3 layers:

### 1. Tokens Layer
- pure design values
- no dependency on MUI

Includes:
- colors
- spacing
- radius
- typography scale
- shadow/elevation

### 2. Theme Layer
- maps tokens into MUI theme system
- defines:
  - palette
  - typography
  - component overrides
  - variants

### 3. Component Layer
- wraps MUI components
- exposes clean, stable APIs
- uses theme + tokens (no hardcoded values)

❗ Never mix these layers.

---

## 4. Core Principles

1. Prefer wrapping MUI instead of rebuilding primitives
2. Prefer theme customization over inline styles
3. Prefer consistency over local optimization
4. Prefer simple and stable APIs over feature-heavy design
5. Prefer composition over configuration explosion
6. Prefer reusable abstractions over one-off solutions

---

## 5. Styling Rules

- Do NOT scatter magic values in `sx` or inline styles
- Always use tokens for:
  - color
  - spacing
  - radius
  - shadow
- Map tokens into theme first, then use them
- Use theme `components` overrides for shared styles
- Keep visual style:
  - clean
  - minimal
  - enterprise-friendly
- Avoid:
  - overly saturated colors
  - heavy shadows
  - inconsistent spacing

---

## 6. Component Design Rules

Every component must:

### API Design
- have a clear TypeScript interface
- use predictable naming (variant, size, disabled, loading, etc.)
- avoid props for one-off use cases

### Behavior
- preserve MUI accessibility
- support keyboard interaction
- handle common states:
  - default
  - hover
  - active
  - disabled
  - loading (if applicable)

### Extensibility
- allow composition when needed
- avoid tightly coupling business logic

---

## 7. Visual Guidelines

The design language should be:

- modern but not trendy
- minimal but not empty
- structured and readable
- comfortable spacing and hierarchy

Guidelines:
- soft shadows
- subtle borders
- balanced white space
- consistent radius
- clear typography hierarchy

---

## 8. Implementation Workflow

When adding or modifying a component:

1. Determine layer:
   - token / theme / component
2. Add or update tokens (if needed)
3. Update theme mapping
4. Implement wrapped component
5. Add Storybook stories
6. Add tests
7. Review API stability

---

## 9. Table Strategy

- Prefer MUI DataGrid for complex tables
- Wrap it into a business-friendly Table component
- Provide:
  - columns config
  - loading state
  - empty state
  - pagination
- Keep API simple and predictable

---

## 10. Modal Strategy

- Always wrap MUI Dialog (not raw Modal)
- Standard structure:
  - title
  - content
  - footer (actions)
- Support:
  - confirm modal
  - custom footer

---

## 11. Form Strategy

- unify all form inputs:
  - label
  - helper text
  - error state
  - spacing
- prepare for integration with react-hook-form
- avoid duplicating logic across fields

---

## 12. Anti-Patterns

DO NOT:

- use raw MUI components directly in shared UI layer
- duplicate logic across components
- hardcode colors or spacing
- add props for single-page needs
- mix business logic into base components
- overuse `sx` for global styling
- create inconsistent variants

---

## 13. Definition of Done

A component is considered complete when:

- API is stable and typed
- styles follow tokens and theme
- visual consistency is validated
- stories cover main states
- tests cover basic behavior
- no business-specific logic included