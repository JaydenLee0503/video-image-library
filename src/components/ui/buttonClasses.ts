import clsx from 'clsx'

export type ButtonVariant = 'primary' | 'secondary' | 'quiet'
export type ButtonSize = 'sm' | 'md'

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
  className?: string
}

/**
 * Shared with react-router `Link`, so a link that looks like a button doesn't
 * need a second copy of the material rules. Lives apart from Button.tsx so that
 * file only exports components and fast refresh keeps working.
 */
export function buttonClasses({
  variant = 'secondary',
  size = 'md',
  block = false,
  className,
}: ButtonStyleOptions = {}): string {
  return clsx(
    'inline-flex select-none items-center justify-center gap-2 border-2 border-ink font-display no-underline',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none',
    size === 'sm' ? 'px-3 py-2 text-display-xs' : 'px-4 py-3 text-display-sm',
    block && 'w-full',
    variant === 'primary' && 'press on-dark bg-riso-red text-paper shadow-hard hover:shadow-hard-lg hover:-translate-x-px hover:-translate-y-px',
    variant === 'secondary' && 'press bg-paper-2 text-ink shadow-hard hover:shadow-hard-lg hover:-translate-x-px hover:-translate-y-px',
    // Quiet skips the shadow entirely, so it also skips the depress — there is
    // nothing to depress into.
    variant === 'quiet' && 'bg-transparent text-ink hover:bg-paper-3',
    className,
  )
}
