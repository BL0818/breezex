import { useEffect } from 'react';
import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import { motion, useReducedMotion } from 'framer-motion';
import { Dialog, DropdownMenu, IconShowcase, RegistrationForm } from '@breezex/ui';
import { useThemeStore } from './store/useThemeStore';

const navItems = ['产品', '案例', '文档'] as const;

export default function App() {
  const mode = useThemeStore((state) => state.mode);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  return (
    <div min-h-screen bg="bg-base" text="fg-base" transition="colors duration-300 ease-out">
      <header sticky top-0 z-30 border-b="1 border/65" bg="bg-base/78" backdrop-blur="lg">
        <div mx-auto max-w-6xl px="4 sm:6" h="16" flex="~ items-center justify-between">
          <NavigationMenu.Root>
            <NavigationMenu.List flex="~ items-center gap-2">
              <NavigationMenu.Item mr="2" text="sm" font="semibold" tracking="0.03em">
                <span flex="~ items-center gap-2">
                  <span className="i-mdi-home h-4 w-4 text-primary" />
                  BreezeX
                </span>
              </NavigationMenu.Item>

              {navItems.map((item) => (
                <NavigationMenu.Item key={item}>
                  <NavigationMenu.Link
                    asChild
                    px="3"
                    py="2"
                    rounded="lg"
                    text="sm slate-700 dark:slate-200"
                    transition="all duration-200 ease-out"
                    hover="bg-slate-200/65 dark:bg-slate-800/65 text-fg-base"
                    focus-visible="outline-none ring-2 ring-primary/50"
                  >
                    <a href="#" aria-label={item}>
                      {item}
                    </a>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              ))}
            </NavigationMenu.List>
          </NavigationMenu.Root>

          <div flex="~ items-center gap-3">
            <button
              type="button"
              onClick={toggleMode}
              px="3"
              py="2"
              rounded="xl"
              border="1 border/70"
              text="sm fg-base"
              bg="surface/85"
              flex="~ items-center gap-2"
              transition="all duration-200 ease-out"
              hover="bg-slate-200/70 dark:bg-slate-800/70"
              focus-visible="outline-none ring-2 ring-primary/60"
              aria-label="切换主题"
            >
              <span
                className={mode === 'dark' ? 'i-mdi-white-balance-sunny h-4 w-4' : 'i-mdi-moon-waning-crescent h-4 w-4'}
                aria-hidden="true"
              />
              {mode === 'dark' ? '浅色' : '深色'}
            </button>
            <DropdownMenu />
          </div>
        </div>
      </header>

      <motion.main
        layout
        mx-auto
        max-w-6xl
        px="4 sm:6"
        py="10 sm:14"
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.35, ease: 'easeOut' }}
      >
        <motion.section layout flex="~ col" gap="6" mb="8">
          <div flex="~ items-center gap-2" text="sm primary" font="medium">
            <span className="i-mdi-sparkles h-4 w-4" aria-hidden="true" />
            React 19 + Radix + Motion + UnoCSS
          </div>

          <h1 text="4xl sm:5xl" font="semibold" leading="tight" tracking="-0.03em" max-w="3xl">
            Monorepo 升级完成
          </h1>

          <p text="lg slate-600 dark:slate-300" max-w="3xl" leading="7">
            当前仓库已拆分为 apps + packages 多包结构，组件、工具和类型可独立复用，并由 Turborepo 统一编排。
          </p>

          <div flex="~ wrap items-center gap-4">
            <Dialog />
          </div>
        </motion.section>

        <div grid="~ cols-1" gap="6">
          <IconShowcase />
          <RegistrationForm />
        </div>
      </motion.main>
    </div>
  );
}
