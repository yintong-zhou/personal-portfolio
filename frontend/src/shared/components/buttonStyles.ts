const variants = {
  main: 'btn-main',
  secondary: 'btn-ghost',
}

export type ButtonVariant = keyof typeof variants

export const buttonClass = (variant: ButtonVariant) => variants[variant]
