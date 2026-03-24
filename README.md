# 🌪️ BreezeX Monorepo Scaffold

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![pnpm](https://img.shields.io/badge/pnpm-%E2%89%A58.0.0-orange.svg)](https://pnpm.io/)
[![Turborepo](https://img.shields.io/badge/turborepo-powered-red.svg)](https://turbo.build/repo)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-purple.svg)](https://vitejs.dev/)

BreezeX 是一个基于 `pnpm + Turborepo` 构建的现代化、高性能中大型前端项目脚手架模板。它提供了一套完整的企业级 Monorepo 解决方案，内置了严格的工程化规范、开箱即用的组件库以及完善的 CI/CD 流程。

## ✨ 核心特性

- 📦 **Monorepo 管理**：使用 `pnpm workspaces` 和 `Turborepo`，实现极速的依赖安装与任务构建。
- ⚛️ **现代技术栈**：基于 `React 18` 和 `Vite` 构建，提供极致的开发体验和生产性能。
- 🎨 **原子化 CSS**：集成 `UnoCSS`，提供快速且灵活的样式编写能力。
- 📚 **组件驱动**：集成 `Storybook` 作为组件的独立开发环境和文档中心。
- 🚀 **版本管理**：使用 `Changesets` 进行包的版本控制和更新日志生成。
- 🛡️ **质量保证**：内置代码规范（ESLint/Prettier）、类型检查（TypeScript）以及包体积和协议白名单检测。

## 🏗️ Workspace 结构

BreezeX 采用清晰的分层架构，将应用与共享包进行了解耦：

### 📱 应用 (Apps)

- `apps/web`：核心业务集成应用（Vite + React + UnoCSS）
- `apps/playground`：组件隔离调试与文档演示中心（Storybook）

### 📦 共享包 (Packages)

- `packages/ui`：可独立发布的 React UI 组件库
- `packages/utils`：可发布的通用工具函数库
- `packages/types`：零运行时依赖的全局类型声明包
- `packages/config`：共享工程化配置（TSConfig 等）

## 🚀 快速开始

### 前置要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
# 克隆仓库
git clone https://github.com/BL0818/breezex.git

# 进入目录
cd breezex

# 安装所有依赖
pnpm install
```

### 开发指令

```bash
# 启动所有应用的开发服务器（Web 应用和 Storybook）
pnpm dev

# 仅启动 Web 应用
pnpm dev --filter web

# 仅启动组件库展示文档
pnpm dev --filter playground
```

## 🛠️ 常用命令字典

| 命令 | 描述 |
| --- | --- |
| `pnpm install` | 安装整个工作区的依赖 |
| `pnpm dev` | 启动所有本地开发服务器 |
| `pnpm build` | 增量构建所有项目和包 |
| `pnpm lint` | 运行代码静态检查 |
| `pnpm typecheck` | 执行 TypeScript 类型检查 |
| `pnpm test` | 运行单元测试（如有） |
| `pnpm size` | 检查构建产物体积是否超出限制 |

## 📦 Changesets 发布与版本控制

项目使用 [Changesets](https://github.com/changesets/changesets) 管理包的版本和发布日志。

**CI 强制要求限制**：
CI 流程会在以下核心包有代码变更时，强制要求提交对应的 `.changeset/*.md` 文件：
- `packages/ui`
- `packages/utils`
- `packages/types`

**发布工作流**：
```bash
# 1. 记录变更（交互式选择更改的包和版本策略）
pnpm changeset

# 2. 消耗 changeset，提升相关包版本，并更新 CHANGELOG.md
pnpm changeset:version

# 3. 将新版本的包发布到 npm 注册表
pnpm changeset:publish
```

## ⚡ Remote Cache (Turborepo)

本项目支持配置 Turborepo Remote Cache，极大加速 CI/CD 构建过程。
如需启用 Vercel 远程缓存，请配置以下环境变量：

- `TURBO_TEAM`: 你的 Vercel 团队 ID
- `TURBO_TOKEN`: Vercel 授权 Token

> **提示**：当环境变量缺失时，构建过程会自动退化为本地缓存模式，不会阻断本地开发或 CI 流程。

## 🔐 安全与协议门禁

为保证企业级项目的安全合规，项目内置了严格的依赖检查门禁：

- `pnpm audit --audit-level high`：高危漏洞阻断门禁，存在时将中断 CI
- `pnpm audit --audit-level moderate`：中危漏洞告警提示
- `pnpm licenses:check`：执行开源协议白名单校验，防止引入不合规的开源协议
