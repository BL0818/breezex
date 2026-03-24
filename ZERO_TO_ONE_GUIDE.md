# BreezeX 脚手架从 0 到 1 实战指南

本文档面向第一次使用本仓库的开发者，目标是让你在最短时间内：

1. 拉起一个可开发的 Monorepo 项目
2. 跑通工程质量门禁
3. 新增业务应用与共享包
4. 完成一次规范化发版

---

## 1. 你将得到什么

本脚手架是一个 `pnpm + Turborepo` 的前端 Monorepo 模板，默认包含：

- `apps/web`：业务应用（Vite + React）
- `apps/playground`：组件隔离调试（Storybook）
- `packages/ui`：可发布 UI 组件库
- `packages/utils`：可发布工具函数库
- `packages/types`：零运行时类型包
- `packages/config`：共享工程配置

统一任务入口在根目录，通过 `turbo` 调度：`dev/build/lint/typecheck/test/e2e/size`。

---

## 2. 环境准备

在开始前，请确认本机满足：

- Node.js `>= 20`
- pnpm `10.x`
- Git（用于版本管理和 CI）

建议命令：

```bash
node -v
pnpm -v
git --version
```

如果 `pnpm` 未安装：

```bash
npm i -g pnpm@10
```

---

## 3. 初始化项目

### 3.1 获取仓库并进入目录

```bash
git clone <your-repo-url> my-project
cd my-project
```

### 3.2 安装依赖

```bash
pnpm install
```

### 3.3 一次性健康检查

```bash
pnpm lint
pnpm typecheck
pnpm build
```

期望结果：所有任务成功，且没有阻断级错误。

---

## 4. 启动开发环境

### 4.1 启动全仓开发模式

```bash
pnpm dev
```

该命令会并行启动所有可持久化 `dev` 任务（由 turbo 编排）。

### 4.2 单独启动业务应用

```bash
pnpm --filter @breezex/web dev
```

### 4.3 单独启动组件 Playground（Storybook）

```bash
pnpm --filter @breezex/playground dev
```

---

## 5. 日常开发工作流（推荐顺序）

每次开发建议按以下顺序：

1. 新建功能分支
2. 编码（应用层在 `apps/*`，复用层在 `packages/*`）
3. 本地执行质量门禁
4. 提交代码并发起 PR

常用命令：

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm size
```

---

## 6. 如何新增一个业务应用（示例：`apps/admin`）

### 6.1 创建目录与基础文件

```bash
mkdir -p apps/admin/src
```

创建 `apps/admin/package.json`，建议复用 `apps/web` 的脚本结构（`dev/build/lint/typecheck/test/e2e/size`）。

### 6.2 配置 TypeScript

创建 `apps/admin/tsconfig.json`，`extends` 指向：

- `@breezex/config/tsconfig/react-app`

并按需加 `paths`：

- `@breezex/ui`
- `@breezex/utils`
- `@breezex/types`

### 6.3 配置构建工具

新增 `vite.config.ts`、`index.html`、`src/main.tsx` 等文件。

### 6.4 验证

```bash
pnpm --filter @breezex/admin lint
pnpm --filter @breezex/admin build
```

---

## 7. 如何新增一个共享包（示例：`packages/domain`）

### 7.1 创建目录

```bash
mkdir -p packages/domain/src
```

### 7.2 建议 `package.json` 最小结构

包含：

- `name`: `@breezex/domain`
- `main/module/types/exports/files/sideEffects`
- `scripts`: `dev/build/lint/typecheck/test/e2e/size`

### 7.3 建议构建方式

- 纯 TS 包：`tsup`
- UI 包：`vite library mode + dts`（可参考 `packages/ui`）

### 7.4 被应用消费

在 `apps/web` 或其他应用中通过 workspace 依赖引入：

```json
"@breezex/domain": "workspace:*"
```

---

## 8. 发版流程（Changesets）

本模板使用 Changesets 管理版本与变更日志。

### 8.1 什么时候必须写 changeset

当你修改以下可发布包时，必须新增 `.changeset/*.md`：

- `packages/ui`
- `packages/utils`
- `packages/types`

仓库内置了 `changeset:check`，CI 会阻断未声明变更的 PR。

### 8.2 本地生成 changeset

```bash
pnpm changeset
```

按照提示选择包和版本级别（patch/minor/major）。

### 8.3 版本推进与发布

```bash
pnpm changeset:version
pnpm build
pnpm changeset:publish
```

通常在线上通过 GitHub Actions + `changesets/action` 自动完成。

---

## 9. CI/CD 与缓存

### 9.1 CI 默认包含

- 变更卡点：Changeset Required
- 质量门禁：lint/typecheck/test/build/e2e/size
- 安全门禁：`audit(high)`、`licenses:check`
- 安全报告产物上传：`artifacts/*`

### 9.2 Turborepo Remote Cache（Vercel）

在 CI 或本地设置以下环境变量即可开启远程缓存：

- `TURBO_TEAM`
- `TURBO_TOKEN`

未配置时自动退化为本地缓存，不影响构建正确性。

---

## 10. 安全与合规

### 10.1 漏洞扫描

```bash
pnpm audit:moderate   # 告警级
pnpm audit:high       # 阻断级
```

### 10.2 协议检查

```bash
pnpm licenses:check
```

默认白名单：

- MIT
- ISC
- BSD-2-Clause
- BSD-3-Clause
- Apache-2.0

如出现 `GPL/AGPL/UNKNOWN` 将触发失败。

---

## 11. 常见问题排查

### Q1: `ERR_PNPM_ADDING_TO_ROOT`

你在 workspace 根执行了 `pnpm add`。

- 给子包加依赖：

```bash
pnpm --filter <pkg-name> add <dep>
```

- 明确给根加依赖：

```bash
pnpm add -w <dep>
```

### Q2: Storybook `MainFileEvaluationError`

优先检查：

1. `apps/playground/.storybook/main.ts` 是否可被 ESM 正常执行
2. `package.json` 是否被 BOM 污染
3. Storybook 相关依赖版本是否对齐

### Q3: TypeScript 报原子属性（如 `mt/text/flex`）不存在

确认：

- 项目里存在 React 模块增强声明（如 `attributify.d.ts`）
- 对应目录被 tsconfig `include` 收录

### Q4: `Cannot find module 'node:path'`

如果不希望引入 `@types/node`，请在配置文件中避免直接依赖 Node 类型，使用 `new URL(..., import.meta.url)` 方式解析路径。

---

## 12. 推荐团队规范（落地建议）

- 分支策略：`feature/*`、`fix/*`、`chore/*`
- PR 模板要求：变更说明 + 风险点 + 测试证明
- 可发布包改动必须附带 changeset
- 每次合并前至少通过：`lint/typecheck/build`

---

## 13. 快速命令清单

```bash
# 安装依赖
pnpm install

# 全仓开发
pnpm dev

# 单包开发
pnpm --filter @breezex/web dev
pnpm --filter @breezex/playground dev

# 质量门禁
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm size

# 发布相关
pnpm changeset
pnpm changeset:version
pnpm changeset:publish

# 安全与合规
pnpm audit:moderate
pnpm audit:high
pnpm licenses:check
```

---

如果你希望，我还可以继续补一版：

- 面向团队 onboarding 的 15 分钟极速版指南（1 页）
- 面向 CI 管理员的“上线检查清单”
- 面向业务开发的“新增页面/模块脚手架模板”
