# Compass UI

一个从零搭建的企业级 React + TypeScript + MUI 组件库工作区，目标是对 MUI 做稳定的二次封装，沉淀可长期演进的设计系统与中后台基础组件。

## 为什么这样组织

### 1. Workspace 层

- 使用 `pnpm workspace`，先把组件库放在 `packages/ui`，后续要拆 `icons`、`eslint-config`、`tokens-docs` 都可以平滑扩展。
- 根目录只保留工作区与统一脚本，避免业务代码和组件库耦在一起。

### 2. Tokens / Theme / Components 三层分离

- `tokens` 只放纯设计变量，不依赖 MUI。
- `theme` 负责把 tokens 映射为 MUI theme 与 component overrides。
- `components` 只消费自家 theme 与 tokens，不直接把裸 MUI 暴露给业务。

### 3. 工程化优先

- Vite 负责库构建，Storybook 负责可视化文档，Vitest + RTL 负责单测。
- 所有组件默认都具备：强类型、主题化能力、可扩展 slots/props、可文档化、可测试。

## 目录结构

```text
.
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── packages
│   └── ui
│       ├── package.json
│       ├── tsconfig.json
│       ├── tsconfig.node.json
│       ├── vite.config.ts
│       ├── vitest.setup.ts
│       ├── eslint.config.js
│       ├── .prettierrc.json
│       ├── .storybook
│       │   ├── main.ts
│       │   └── preview.tsx
│       ├── src
│       │   ├── index.ts
│       │   ├── tokens
│       │   ├── theme
│       │   ├── components
│       │   ├── hooks
│       │   ├── types
│       │   └── utils
│       ├── stories
│       └── tests
```

## 安装与启动

```bash
pnpm install
pnpm storybook
```

常用命令：

```bash
pnpm build
pnpm lint
pnpm test
pnpm build-storybook
```

## 基础依赖安装命令

如果你想手动从空目录安装，也可以直接执行：

```bash
pnpm add -D vite typescript @vitejs/plugin-react vite-plugin-dts vitest jsdom @vitest/coverage-v8 @testing-library/react @testing-library/jest-dom @testing-library/user-event eslint @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh prettier storybook @storybook/react @storybook/react-vite @storybook/addon-essentials @storybook/addon-interactions @storybook/test
pnpm --filter @compass/ui add react react-dom @mui/material @mui/icons-material @mui/x-data-grid @emotion/react @emotion/styled
pnpm --filter @compass/ui add -D @types/react @types/react-dom
```

## 如何新增一个组件

### 1. 新建组件目录

在 `packages/ui/src/components` 下创建新的组件目录，例如 `Badge/`。

建议包含：

- `Badge.tsx`
- `Badge.types.ts`
- `index.ts`

### 2. 先定义组件边界

- 优先定义稳定、少而精的 props。
- 不直接透出裸 MUI 复杂能力，必要时通过 `slotProps`、`classes`、`renderXxx` 等方式留扩展口。
- 尽量让默认样式已经足够好看，而不是把“美化责任”丢给业务。

### 3. 再决定设计归属

- 新的颜色、半径、阴影、字号，先进入 `tokens`。
- 如果要映射到 MUI 主题或覆盖默认组件行为，再进入 `theme`。
- 组件内部只消费 tokens/theme，不散落写魔法值。

### 4. 补齐文档与测试

- 在 `stories/` 下新增 `Badge.stories.tsx`。
- 在 `tests/` 下新增 `Badge.test.tsx`。
- 至少覆盖默认态、关键交互态、关键视觉变体。

### 5. 统一导出

- 在组件目录 `index.ts` 导出类型和组件。
- 在 `src/components/index.ts` 与 `src/index.ts` 补上统一出口。

## 当前 MVP 组件

- `Button`
- `FormField`
- `Modal`
- `Table`

这些组件都已经按 `tokens -> theme -> component` 的边界搭好骨架，可以直接继续二次开发。
