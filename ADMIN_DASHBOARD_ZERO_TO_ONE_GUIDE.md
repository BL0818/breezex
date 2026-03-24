# 中大型管理后台从 0 到 1 快速搭建示例（BreezeX）

本文档是一份可直接照着执行的示例方案，目标是用 BreezeX Monorepo 脚手架，在 1~2 天内搭起一个“可持续迭代”的中大型后台前端框架。

---

## 1. 目标定义（先对齐）

本示例默认你要搭建一个典型管理后台，包含：

- 登录与权限控制（RBAC）
- 多级菜单与动态路由
- 常见业务模块（用户、角色、组织、审计日志）
- 统一请求层、错误处理、表格查询页模板
- 基础监控与质量门禁

---

## 2. 推荐技术方案（基于当前脚手架）

- 应用层：`apps/web`（可改名为 `apps/admin`）
- UI 复用：`packages/ui`
- 工具与公共能力：`packages/utils`
- 业务类型契约：`packages/types`
- 工程配置：`packages/config`

建议保留：

- React + Vite + TypeScript
- TanStack Query（服务端状态）
- Zustand（少量客户端状态）
- Radix + UnoCSS（基础 UI 能力）

---

## 3. 从 0 到 1 的执行步骤

### Step 1：准备并跑通骨架

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
```

通过标准：全部成功，无阻断错误。

### Step 2：确定应用命名

你有两种做法：

1. 直接沿用 `apps/web` 作为后台主应用（最快）
2. 复制为 `apps/admin`，`apps/web` 留作官网（推荐长期）

如果走第 2 种：

```bash
# 示例（Windows PowerShell）
Copy-Item -Recurse apps/web apps/admin
```

然后修改 `apps/admin/package.json` 的 `name` 为 `@breezex/admin`。

### Step 3：先搭“壳子”再填业务

优先搭建后台外壳（Layout），建议包含：

- 顶部栏（租户切换、用户菜单、通知）
- 左侧菜单（支持折叠）
- 主内容区（路由出口）
- 标签页导航（可选）

先做一个最小路由：

- `/login`
- `/dashboard`
- `/system/users`
- `/system/roles`
- `/audit/logs`

### Step 4：权限模型（RBAC）

定义这三层数据：

1. `PermissionCode`：如 `user.read`、`role.write`
2. `Role`：绑定一组权限码
3. `CurrentUser`：包含角色与权限

推荐做法：

- 路由对象上加 `requiredPermissions`
- 菜单渲染前先按权限过滤
- 按钮级权限用 `can('xxx')` 控制显隐

### Step 5：接口分层（非常关键）

在 `apps/admin/src` 内建议建立：

- `api/client.ts`：请求实例、拦截器、统一错误映射
- `api/modules/*.ts`：按业务域拆分接口
- `features/*/hooks`：每个页面域自己的查询与变更 hooks
- `features/*/types`：页面局部类型

统一约定：

- 所有接口响应先过一层 `normalize`
- Query Key 命名固定：`['users','list',params]`
- 写接口后统一做 query invalidation

### Step 6：页面模板化（中大型项目提效关键）

为后台高频页面先固化模板：

1. 列表查询页（筛选区 + 表格 + 分页）
2. 表单弹窗（新增/编辑）
3. 详情抽屉（只读信息）
4. 批量操作条（启停/删除/导入导出）

建议把通用块沉淀到 `packages/ui`：

- `DataTableShell`
- `FilterForm`
- `FormDialog`
- `PermissionGuard`

### Step 7：状态管理分工

避免状态混乱，按以下规则分工：

- 服务端数据：TanStack Query
- 短期 UI 状态（抽屉开关、表格列设置）：Zustand
- 主题/布局偏好：Zustand + localStorage

### Step 8：错误与空态标准化

统一处理：

- 401：跳转登录 + 清理会话
- 403：展示无权限页
- 5xx：全局错误提示 + 上报
- 空列表：统一 Empty 组件
- 首屏加载：统一 Skeleton

### Step 9：质量门禁接入业务节奏

开发分支每天至少跑：

```bash
pnpm lint
pnpm typecheck
pnpm --filter @breezex/admin build
```

提 PR 前跑全量：

```bash
pnpm test
pnpm build
pnpm size
```

### Step 10：上线前检查清单

上线前必须确认：

- 权限点覆盖（菜单、页面、按钮）
- 错误码映射完整（401/403/409/422/500）
- 关键页面性能达标（首屏、列表分页）
- 审计日志相关操作可追踪
- CI 全绿 + 安全与协议检查通过

---

## 4. 推荐目录结构（示例）

```text
apps/admin/src
  app/
    router/
    providers/
    layout/
  api/
    client.ts
    modules/
      user.ts
      role.ts
      audit.ts
  features/
    auth/
    dashboard/
    user-management/
    role-management/
    audit-log/
  shared/
    constants/
    utils/
    hooks/
  pages/
    login/
    dashboard/
    system/
    audit/
```

---

## 5. 第一个可交付里程碑（建议）

建议把第一周拆成 3 个里程碑：

1. `M1`（1~2 天）：基础壳 + 登录 + 仪表盘骨架 + RBAC 基础
2. `M2`（2~3 天）：用户/角色模块打通（列表、增改、权限点）
3. `M3`（1~2 天）：审计日志 + 全链路门禁 + 文档沉淀

---

## 6. 对应命令速查

```bash
# 安装
pnpm install

# 启动后台应用（若用 apps/web）
pnpm --filter @breezex/web dev

# 启动 playground
pnpm --filter @breezex/playground dev

# 质量检查
pnpm lint
pnpm typecheck
pnpm build

# 发布流程（涉及可发布包变更时）
pnpm changeset
pnpm changeset:version
pnpm changeset:publish
```

---

## 7. 常见坑提醒

- 把业务临时组件直接堆进 `packages/ui`，会导致组件库膨胀。
- 权限只做路由级，不做按钮级，后期极易出现越权操作。
- Query key 无规范，导致缓存混乱与数据不一致。
- 不做页面模板沉淀，中后期开发效率会明显下降。

---

## 8. 下一步建议

如果你准备正式开工，建议马上做这三件事：

1. 先确定后台信息架构（菜单树 + 路由树 + 权限码）
2. 先实现 1 个完整业务模块（用户管理）作为模板
3. 把“页面模板 + 权限守卫 + 请求层规范”沉淀为团队标准

这份文档可作为项目启动会和新人入项的执行手册。
