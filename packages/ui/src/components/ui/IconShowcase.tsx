import { Icon } from '@iconify/react';

export function IconShowcase() {
  return (
    <section className="rounded-2xl border border-slate-300/70 bg-white/78 p-5 backdrop-blur-lg dark:border-slate-700/70 dark:bg-slate-900/72">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
          <span className="i-mdi-image-filter-hdr h-5 w-5 text-primary" aria-hidden="true" />
          双模图标系统演示
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">组件模式 + 类名模式</span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <article className="rounded-xl border border-slate-300/60 p-4 dark:border-slate-700/60">
          <h4 className="mb-2 text-sm text-slate-500 dark:text-slate-400">方式 A: 组件模式</h4>
          <div className="mb-2 flex items-center gap-4">
            <Icon icon="mdi:home" className="h-8 w-8 text-green-500" />
            <Icon icon="fa-solid:user" className="h-6 w-6 text-rose-500" />
          </div>
          <code className="text-xs">{'<Icon icon="mdi:home" />'}</code>
          <br />
          <code className="text-xs">{'<Icon icon="fa-solid:user" />'}</code>
        </article>

        <article className="rounded-xl border border-slate-300/60 p-4 dark:border-slate-700/60">
          <h4 className="mb-2 text-sm text-slate-500 dark:text-slate-400">方式 B: 类名模式</h4>
          <div className="mb-2 flex items-center gap-4">
            <div className="i-mdi-lock h-6 w-6 text-blue-500" />
            <span className="i-fa-brands-github cursor-pointer text-3xl text-gray-800 hover:text-black dark:text-slate-200 dark:hover:text-white" />
          </div>
          <code className="text-xs">{'<div className="i-mdi-lock ..." />'}</code>
        </article>
      </div>

      <p className="mt-4 text-xs leading-6 text-slate-500 dark:text-slate-400">
        提示：组件模式适合需要 TS 提示和事件传参的场景，类名模式适合纯装饰图标，运行时开销更低。
      </p>
    </section>
  );
}
