import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { buttonClasses } from './buttonClasses'
import type { ButtonStyleOptions } from './buttonClasses'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleOptions {
  children: ReactNode
}

export function Button({
  variant,
  size,
  block,
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, block, className })} {...rest}>
      {children}
    </button>
  )
}
