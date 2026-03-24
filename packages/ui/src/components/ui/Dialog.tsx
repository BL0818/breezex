import { type ReactNode, useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface DialogProps {
  triggerLabel?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
}

export function Dialog({
  triggerLabel = '打开模态框',
  title = '电影级对话框',
  description = 'Radix 负责可访问性，Framer Motion 负责过渡动画。',
  children,
}: DialogProps) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          {triggerLabel}
        </button>
      </DialogPrimitive.Trigger>

      <AnimatePresence>
        {open ? (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.12 : 0.22, ease: 'easeOut' }}
                className="fixed inset-0 z-40 bg-slate-950/48 backdrop-blur-sm"
              />
            </DialogPrimitive.Overlay>

            <DialogPrimitive.Content asChild forceMount>
              <motion.div
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                transition={
                  reducedMotion
                    ? { duration: 0.14, ease: 'easeOut' }
                    : { type: 'spring', stiffness: 320, damping: 26 }
                }
                className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,40rem)] max-h-[85vh] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-2xl border border-slate-300/70 bg-white/95 p-6 shadow-2xl backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/92"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <DialogPrimitive.Title className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                      {title}
                    </DialogPrimitive.Title>
                    <DialogPrimitive.Description className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {description}
                    </DialogPrimitive.Description>
                  </div>

                  <DialogPrimitive.Close asChild>
                    <button
                      type="button"
                      aria-label="关闭对话框"
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-200/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 dark:hover:text-white"
                    >
                      <span className="i-mdi-close h-4 w-4" aria-hidden="true" />
                    </button>
                  </DialogPrimitive.Close>
                </div>

                <div className="mt-6 text-sm leading-6 text-slate-700 dark:text-slate-200">
                  {children ?? (
                    <p>
                      这个示例保留了 Radix 的焦点管理与 Esc 关闭语义，并通过 Motion 提供完整进退场动画。
                    </p>
                  )}
                </div>
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        ) : null}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}

