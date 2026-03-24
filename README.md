# BreezeX Monorepo Scaffold

基于 `pnpm + Turborepo` 的中大型前端项目脚手架模板。

## Workspace 结构

- `apps/web`：业务集成应用（Vite + React）
- `apps/playground`：组件隔离调试与文档演示（Storybook）
- `packages/ui`：可发布 UI 组件库
- `packages/utils`：可发布工具函数库
- `packages/types`：零运行时依赖类型包
- `packages/config`：共享工程配置

## 常用命令

```bash
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
pnpm test
pnpm e2e
pnpm size
```

## Changesets 发布

```bash
pnpm changeset
pnpm changeset:version
pnpm changeset:publish
```

CI 会在以下目录有变更时强制要求 `.changeset/*.md`：

- `packages/ui`
- `packages/utils`
- `packages/types`

## Remote Cache

设置以下环境变量即可启用 Turborepo Remote Cache（Vercel）：

- `TURBO_TEAM`
- `TURBO_TOKEN`

缺失时自动退化为本地缓存，不阻断 CI。

## 安全与协议门禁

- `pnpm audit --audit-level high` 作为阻断门禁
- `pnpm audit --audit-level moderate` 仅告警
- `pnpm licenses:check` 执行协议白名单校验
