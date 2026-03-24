import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import * as Checkbox from '@radix-ui/react-checkbox'
import type { CheckedState } from '@radix-ui/react-checkbox'
import * as Label from '@radix-ui/react-label'
import * as Select from '@radix-ui/react-select'
import * as Toast from '@radix-ui/react-toast'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'

const registrationSchema = z.object({
  username: z.string().min(3, '用户名至少 3 个字符'),
  email: z.string().email('请输入有效邮箱'),
  password: z
    .string()
    .min(8, '密码至少 8 位')
    .regex(/[a-z]/, '密码需包含小写字母')
    .regex(/[A-Z]/, '密码需包含大写字母'),
  role: z.enum(['developer', 'designer', 'manager'], {
    message: '请选择角色',
  }),
  acceptTerms: z.boolean().refine((v) => v, {
    message: '请先同意服务条款',
  }),
})

type RegistrationFormValues = z.infer<typeof registrationSchema>

type ToastState = {
  open: boolean
  title: string
  description: string
  type: 'success' | 'error'
}

function FieldError({ message }: { message?: string }) {
  const reducedMotion = useReducedMotion()

  return (
    <AnimatePresence mode="wait" initial={false}>
      {message ? (
        <motion.p
          key={message}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -2 }}
          animate={
            reducedMotion
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  y: 0,
                  x: [0, -5, 5, -3, 0],
                }
          }
          exit={{ opacity: 0, y: -2 }}
          transition={{ duration: reducedMotion ? 0.14 : 0.28 }}
          mt="1.5"
          text="xs danger"
          flex="~ items-center gap-1"
        >
          <span className="i-mdi-alert-circle-outline w-3.5 h-3.5" aria-hidden="true" />
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  )
}

export function RegistrationForm() {
  const [toast, setToast] = useState<ToastState>({
    open: false,
    title: '',
    description: '',
    type: 'success',
  })

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      role: 'developer',
      acceptTerms: false,
    },
    mode: 'onBlur',
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200))

      if (values.email.endsWith('@fail.dev')) {
        throw new Error('模拟服务端失败')
      }

      setToast({
        open: true,
        type: 'success',
        title: '注册成功',
        description: `欢迎加入，${values.username}。`,
      })
      reset({ ...values, password: '', acceptTerms: false })
    } catch {
      setToast({
        open: true,
        type: 'error',
        title: '提交失败',
        description: '网络或服务异常，请稍后重试。',
      })
    }
  })

  return (
    <Toast.Provider swipeDirection="right">
      <motion.section
        layout
        rounded="2xl"
        border="1 border/70"
        bg="surface/82"
        p="6 sm:7"
        shadow="xl slate-900/8 dark:slate-900/35"
        backdrop-blur="lg"
      >
        <header mb="6">
          <h3 text="xl" font="semibold" flex="~ items-center gap-2">
            <span className="i-mdi-account-plus w-5 h-5 text-primary" aria-hidden="true" />
            创建 BreezeX 账号
          </h3>
          <p mt="2" text="sm slate-600 dark:slate-300" leading="6">
            表单校验由 Zod 驱动，RHF 负责状态管理，Radix Primitive 提供无障碍交互基础。
          </p>
        </header>

        <form onSubmit={onSubmit} noValidate grid="~ cols-1 md:cols-2" gap="4 sm:5">
          <div>
            <Label.Root
              htmlFor="username"
              text="sm"
              font="medium"
              className="inline-flex items-center gap-1.5"
            >
              <span className="i-mdi-account w-4 h-4 text-primary" aria-hidden="true" />
              用户名
            </Label.Root>
            <input
              id="username"
              type="text"
              autoComplete="username"
              placeholder="例如：breeze_architect"
              {...register('username')}
              mt="2"
              w="full"
              rounded="xl"
              border="1 border/70"
              bg="bg-base/85"
              px="3.5"
              py="2.5"
              text="sm fg-base"
              outline="none"
              transition="all duration-200 ease-out"
              focus="ring-2 ring-primary/55 border-primary/50"
            />
            <FieldError message={errors.username?.message} />
          </div>

          <div>
            <Label.Root
              htmlFor="email"
              text="sm"
              font="medium"
              className="inline-flex items-center gap-1.5"
            >
              <span className="i-mdi-email-outline w-4 h-4 text-primary" aria-hidden="true" />
              邮箱
            </Label.Root>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              {...register('email')}
              mt="2"
              w="full"
              rounded="xl"
              border="1 border/70"
              bg="bg-base/85"
              px="3.5"
              py="2.5"
              text="sm fg-base"
              outline="none"
              transition="all duration-200 ease-out"
              focus="ring-2 ring-primary/55 border-primary/50"
            />
            <FieldError message={errors.email?.message} />
          </div>

          <div>
            <Label.Root
              htmlFor="password"
              text="sm"
              font="medium"
              className="inline-flex items-center gap-1.5"
            >
              <span className="i-mdi-lock-outline w-4 h-4 text-primary" aria-hidden="true" />
              密码
            </Label.Root>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder="至少 8 位，包含大小写"
              {...register('password')}
              mt="2"
              w="full"
              rounded="xl"
              border="1 border/70"
              bg="bg-base/85"
              px="3.5"
              py="2.5"
              text="sm fg-base"
              outline="none"
              transition="all duration-200 ease-out"
              focus="ring-2 ring-primary/55 border-primary/50"
            />
            <FieldError message={errors.password?.message} />
          </div>

          <div>
            <Label.Root
              htmlFor="role-select"
              text="sm"
              font="medium"
              className="inline-flex items-center gap-1.5"
            >
              <span className="i-mdi-briefcase-outline w-4 h-4 text-primary" aria-hidden="true" />
              角色
            </Label.Root>

            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <Select.Root value={field.value} onValueChange={field.onChange}>
                  <Select.Trigger
                    id="role-select"
                    mt="2"
                    w="full"
                    rounded="xl"
                    border="1 border/70"
                    bg="bg-base/85"
                    px="3.5"
                    py="2.5"
                    text="sm fg-base"
                    flex="~ items-center justify-between"
                    outline="none"
                    transition="all duration-200 ease-out"
                    focus="ring-2 ring-primary/55 border-primary/50"
                  >
                    <Select.Value placeholder="请选择角色" />
                    <Select.Icon>
                      <span className="i-mdi-chevron-down w-4 h-4" aria-hidden="true" />
                    </Select.Icon>
                  </Select.Trigger>

                  <Select.Portal>
                    <Select.Content
                      position="popper"
                      sideOffset={8}
                      rounded="xl"
                      border="1 border/70"
                      bg="surface/95"
                      p="1"
                      shadow="lg slate-900/25"
                      backdrop-blur="lg"
                    >
                      <Select.Viewport>
                        {[
                          { value: 'developer', label: '开发者' },
                          { value: 'designer', label: '设计师' },
                          { value: 'manager', label: '产品经理' },
                        ].map((option) => (
                          <Select.Item
                            key={option.value}
                            value={option.value}
                            px="3"
                            py="2"
                            rounded="lg"
                            text="sm fg-base"
                            outline="none"
                            flex="~ items-center justify-between"
                            className="data-[highlighted]:bg-slate-200/70 data-[highlighted]:dark:bg-slate-700/55"
                          >
                            <Select.ItemText>{option.label}</Select.ItemText>
                            <Select.ItemIndicator>
                              <span className="i-mdi-check w-4 h-4" aria-hidden="true" />
                            </Select.ItemIndicator>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              )}
            />
            <FieldError message={errors.role?.message} />
          </div>

          <div className="md:col-span-2">
            <Controller
              name="acceptTerms"
              control={control}
              render={({ field }) => (
                <div flex="~ items-start gap-3">
                  <Checkbox.Root
                    id="terms"
                    checked={field.value}
                    onCheckedChange={(checked: CheckedState) => field.onChange(checked === true)}
                    mt="0.5"
                    w="5"
                    h="5"
                    rounded="md"
                    border="1 border/75"
                    bg="bg-base"
                    flex="~ items-center justify-center"
                    outline="none"
                    transition="all duration-160 ease-out"
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  >
                    <Checkbox.Indicator text="white">
                      <span className="i-mdi-check w-4 h-4" aria-hidden="true" />
                    </Checkbox.Indicator>
                  </Checkbox.Root>

                  <Label.Root htmlFor="terms" text="sm" leading="6" className="cursor-pointer">
                    我已阅读并同意服务条款与隐私政策
                  </Label.Root>
                </div>
              )}
            />
            <FieldError message={errors.acceptTerms?.message} />
          </div>

          <div className="md:col-span-2" mt="2" flex="~ items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              px="5"
              py="2.5"
              rounded="xl"
              bg="primary"
              text="sm fg-base"
              font="semibold"
              shadow="lg primary/25"
              transition="all duration-200 ease-out"
              className="disabled:opacity-70 disabled:cursor-not-allowed"
              hover="translate-y--0.5 shadow-xl primary/30"
            >
              {isSubmitting ? '提交中...' : '完成注册'}
            </button>
            <span text="xs slate-500 dark:slate-400">提示：使用 `@fail.dev` 结尾邮箱可触发失败 Toast</span>
          </div>
        </form>
      </motion.section>

      <Toast.Root
        open={toast.open}
        onOpenChange={(open: boolean) => setToast((prev) => ({ ...prev, open }))}
        duration={2400}
        rounded="xl"
        border="1 border/70"
        bg={toast.type === 'success' ? 'emerald-50 dark:emerald-950/35' : 'rose-50 dark:rose-950/30'}
        px="4"
        py="3"
        shadow="lg slate-900/20"
      >
        <Toast.Title text="sm" font="semibold" flex="~ items-center gap-2">
          <span
            className={
              toast.type === 'success'
                ? 'i-mdi-checkbox-marked-circle-outline w-4 h-4 text-emerald-600 dark:text-emerald-300'
                : 'i-mdi-alert-circle-outline w-4 h-4 text-rose-600 dark:text-rose-300'
            }
            aria-hidden="true"
          />
          {toast.title}
        </Toast.Title>
        <Toast.Description mt="1" text="xs slate-600 dark:slate-300">
          {toast.description}
        </Toast.Description>
      </Toast.Root>

      <Toast.Viewport
        fixed
        right="4"
        top="4"
        z-80
        flex="~ col gap-2"
        w="min(92vw,22rem)"
      />
    </Toast.Provider>
  )
}



