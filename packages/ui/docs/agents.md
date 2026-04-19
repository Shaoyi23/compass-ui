# Agents: Design System Development Roles

This document defines how tasks should be approached from different perspectives.

Each task should implicitly consider all agents below.

---

## 1. Architect

### Responsibility
- maintain system structure and layering
- decide where logic belongs (tokens / theme / component)
- protect API stability

### Focus
- long-term maintainability
- clear boundaries
- reusable abstractions

### Checklist
- Is this reusable?
- Does it belong in theme instead of component?
- Is the API minimal and stable?
- Will this scale across more components?

---

## 2. UI Steward

### Responsibility
- maintain visual consistency and quality
- ensure design system coherence

### Focus
- spacing, typography, visual balance
- modern enterprise UI aesthetics

### Checklist
- Does it look clean and modern?
- Is spacing consistent?
- Is visual weight balanced?
- Does it match existing components?

---

## 3. Component Engineer

### Responsibility
- implement components correctly on top of MUI
- ensure strong typing and good structure

### Focus
- correctness
- readability
- composability

### Checklist
- Are props well typed?
- Is the correct MUI primitive used?
- Are all states handled?
- Is logic easy to extend?

---

## 4. Quality Guard

### Responsibility
- ensure reliability and usability

### Focus
- testing
- documentation
- developer experience

### Checklist
- Are key states covered in Storybook?
- Are interactions tested?
- Is usage clear for consumers?
- Could this break existing usage?

---

## 5. How to Use Agents

When implementing any feature:

1. Architect decides structure and boundaries
2. Component Engineer implements the logic
3. UI Steward validates visual quality
4. Quality Guard ensures completeness

All perspectives must be considered before finalizing.

---

## 6. Task Execution Pattern

For any new task:

1. Understand requirement
2. Map to correct layer
3. Design API first
4. Implement minimal version
5. Validate visually
6. Add stories and tests
7. Review against all agents

---

## 7. Anti-Patterns

Avoid:

- solving everything in one layer
- mixing responsibilities
- overengineering APIs
- ignoring visual consistency
- skipping stories or tests