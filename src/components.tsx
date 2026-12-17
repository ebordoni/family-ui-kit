import { Button, Modal, Paper, type ButtonProps, type ModalProps, type PaperProps } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'
import type { ComponentPropsWithoutRef } from 'react'

export type FamilyButtonProps = ButtonProps & ComponentPropsWithoutRef<'button'>
export function FamilyButton({ className, ...props }: FamilyButtonProps) {
  return <Button {...props} className={['family-button', className].filter(Boolean).join(' ')} />
}

export type FamilyCardProps = PaperProps & ComponentPropsWithoutRef<'div'>
export function FamilyCard({ className, ...props }: FamilyCardProps) {
  return <Paper {...props} className={['family-card', className].filter(Boolean).join(' ')} />
}

export type FamilyDialogProps = ModalProps & { closeLabel: string }
export function FamilyDialog({ closeLabel, fullScreen, classNames, closeButtonProps, ...props }: FamilyDialogProps) {
  const mobile = useMediaQuery('(max-width: 720px)', false, { getInitialValueInEffect: false })
  return <Modal {...props} fullScreen={fullScreen ?? mobile}
    classNames={(theme, parameters, context) => {
      const provided = typeof classNames === 'function' ? classNames(theme, parameters, context) : classNames
      return {
        ...provided,
        content: ['family-dialog-content', provided?.content].filter(Boolean).join(' '),
        header: ['family-dialog-header', provided?.header].filter(Boolean).join(' '),
        title: ['family-dialog-title', provided?.title].filter(Boolean).join(' '),
        close: ['family-dialog-close', provided?.close].filter(Boolean).join(' '),
      }
    }}
    closeButtonProps={{ ...closeButtonProps, 'aria-label': closeLabel }} />
}
