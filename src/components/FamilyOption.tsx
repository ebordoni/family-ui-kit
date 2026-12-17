import type { ButtonHTMLAttributes } from 'react'

export type FamilyOptionProps = ButtonHTMLAttributes<HTMLButtonElement>
export function FamilyOption({ className, type = 'button', ...props }: FamilyOptionProps) {
  return <button {...props} type={type} className={['family-option', className].filter(Boolean).join(' ')} />
}
