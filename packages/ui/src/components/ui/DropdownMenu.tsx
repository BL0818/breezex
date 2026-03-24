import { useState } from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const itemClassName =
  'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-slate-800 outline-none transition-all duration-200 data-[highlighted]:translate-x-0.5 data-[highlighted]:bg-slate-100/85 dark:text-slate-100 dark:data-[highlighted]:bg-slate-700/45';

export function DropdownMenu() {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <DropdownMenuPrimitive.Root open={open} onOpenChange={setOpen}>
      <DropdownMenuPrimitive.Trigger asChild>
        <button
          type="button"
          className="flex items-center gap-2 rounded-xl border border-slate-300/70 bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-800 backdrop-blur-md transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/55 dark:border-slate-700/70 dark:bg-slate-900/65 dark:text-slate-100 dark:hover:bg-slate-900"
        >
          工作区菜单
          <span className="i-mdi-chevron-down h-4 w-4" aria-hidden="true" />
        </button>
      </DropdownMenuPrimitive.Trigger>

      <DropdownMenuPrimitive.Portal forceMount>
        <AnimatePresence>
          {open ? (
            <DropdownMenuPrimitive.Content asChild forceMount sideOffset={10} align="end">
              <motion.div
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -4 }}
                transition={
                  reducedMotion
                    ? { duration: 0.12, ease: 'easeOut' }
                    : { type: 'spring', stiffness: 360, damping: 28, mass: 0.7 }
                }
                className="z-50 min-w-56 rounded-2xl border border-slate-300/65 bg-white/90 p-1.5 shadow-xl shadow-slate-900/22 backdrop-blur-xl dark:border-slate-700/65 dark:bg-slate-900/88"
              >
                <DropdownMenuPrimitive.Item className={itemClassName}>
                  <span className="flex items-center gap-2.5">
                    <span className="i-mdi-account h-4 w-4" aria-hidden="true" />
                    个人资料
                  </span>
                </DropdownMenuPrimitive.Item>

                <DropdownMenuPrimitive.Item className={itemClassName}>
                  <span className="flex items-center gap-2.5">
                    <span className="i-mdi-cog-outline h-4 w-4" aria-hidden="true" />
                    偏好设置
                  </span>
                </DropdownMenuPrimitive.Item>

                <DropdownMenuPrimitive.CheckboxItem checked className={itemClassName}>
                  <DropdownMenuPrimitive.ItemIndicator>
                    <span className="i-mdi-check h-4 w-4" aria-hidden="true" />
                  </DropdownMenuPrimitive.ItemIndicator>
                  开启通知
                </DropdownMenuPrimitive.CheckboxItem>

                <DropdownMenuPrimitive.Separator className="my-1.5 h-px bg-slate-300/70 dark:bg-slate-700/70" />

                <DropdownMenuPrimitive.Item
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-rose-600 outline-none transition-all duration-200 data-[highlighted]:translate-x-0.5 data-[highlighted]:bg-rose-50/90 dark:text-rose-300 dark:data-[highlighted]:bg-rose-500/16"
                >
                  <span className="i-mdi-logout h-4 w-4" aria-hidden="true" />
                  退出登录
                </DropdownMenuPrimitive.Item>
              </motion.div>
            </DropdownMenuPrimitive.Content>
          ) : null}
        </AnimatePresence>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  );
}
